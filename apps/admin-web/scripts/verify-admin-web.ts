import * as fs from 'node:fs';
import * as path from 'node:path';
import * as ts from 'typescript';

export type ViolationCategory =
  | 'fetch'
  | 'axios'
  | 'xmlhttprequest'
  | 'websocket'
  | 'eventsource'
  | 'api-client'
  | 'backend-url'
  | 'storage-write'
  | 'cookie-write'
  | 'payment-sdk'
  | 'upload-operation';

export interface RuntimeViolation {
  category: ViolationCategory;
  rule: string;
  file: string;
  line: number;
  column: number;
  snippet: string;
}

export interface ExternalStaticResource {
  file: string;
  line: number;
  url: string;
  kind: 'font-stylesheet' | 'external-link';
}

export interface CheckResult {
  name: string;
  passed: boolean;
  details?: string;
}

export interface ScanReport {
  scannedRuntimeFiles: string[];
  excludedEntries: Array<{ path: string; reason: string }>;
  violations: RuntimeViolation[];
  externalStaticResources: ExternalStaticResource[];
  checks: CheckResult[];
}

const RUNTIME_JS_TS_EXTS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs'];

const FORBIDDEN_API_CLIENT_MODULES = new Set([
  '@aeo-nexus/api-client',
  'ky',
  'got',
  'superagent',
  'ofetch',
  'undici',
  'node-fetch',
  'isomorphic-fetch',
  'cross-fetch',
  'graphql-request',
  '@apollo/client',
]);

const FORBIDDEN_WS_SSE_MODULES = new Set([
  'ws',
  'socket.io-client',
  'reconnecting-websocket',
  'eventsource',
]);

const FORBIDDEN_PAYMENT_MODULES = new Set([
  'stripe',
  'stripe-js',
  '@stripe/stripe-js',
  '@stripe/react-stripe-js',
  '@paypal/react-paypal-js',
  '@paypal/paypal-js',
  'braintree-web',
  'razorpay',
]);

const FORBIDDEN_UPLOAD_MODULES = new Set([
  '@aws-sdk/client-s3',
  '@aws-sdk/s3-request-presigner',
  'aws-sdk',
  '@google-cloud/storage',
  '@azure/storage-blob',
  'uploadthing',
  '@uploadthing/react',
  'cloudinary',
  'tus-js-client',
  '@uppy/core',
  '@uppy/xhr-upload',
  '@uppy/aws-s3',
]);

const FORBIDDEN_UPLOAD_CONSTRUCTORS = new Set([
  'FormData',
  'PutObjectCommand',
  'CreateMultipartUploadCommand',
  'UploadPartCommand',
  'CompleteMultipartUploadCommand',
]);

const FORBIDDEN_ENV_VARS = new Set([
  'NEXT_PUBLIC_API_URL',
  'API_URL',
  'BACKEND_URL',
  'NEXT_PUBLIC_BACKEND_URL',
]);

const STORAGE_MUTATION_METHODS = new Set(['setItem', 'removeItem', 'clear']);

const GLOBAL_RECEIVERS = new Set(['window', 'globalThis', 'self']);

function getScriptKind(filePath: string): ts.ScriptKind {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.tsx')) return ts.ScriptKind.TSX;
  if (lower.endsWith('.ts')) return ts.ScriptKind.TS;
  if (lower.endsWith('.jsx')) return ts.ScriptKind.JSX;
  return ts.ScriptKind.JS;
}

function getLineCol(sf: ts.SourceFile, pos: number): { line: number; column: number } {
  const lc = sf.getLineAndCharacterOfPosition(pos);
  return { line: lc.line + 1, column: lc.character + 1 };
}

function getSnippet(sf: ts.SourceFile, node: ts.Node): string {
  return node.getText(sf).replace(/\s+/g, ' ').trim().slice(0, 110);
}

function getStaticStringValue(node: ts.Expression): string | null {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return null;
}

function isStorageObject(expr: ts.Expression): 'localStorage' | 'sessionStorage' | null {
  if (ts.isIdentifier(expr)) {
    if (expr.text === 'localStorage' || expr.text === 'sessionStorage') return expr.text;
    return null;
  }
  if (ts.isPropertyAccessExpression(expr)) {
    if (
      ts.isIdentifier(expr.expression) &&
      GLOBAL_RECEIVERS.has(expr.expression.text) &&
      (expr.name.text === 'localStorage' || expr.name.text === 'sessionStorage')
    ) {
      return expr.name.text;
    }
  }
  if (ts.isElementAccessExpression(expr)) {
    const key = getStaticStringValue(expr.argumentExpression);
    if (
      ts.isIdentifier(expr.expression) &&
      GLOBAL_RECEIVERS.has(expr.expression.text) &&
      (key === 'localStorage' || key === 'sessionStorage')
    ) {
      return key;
    }
  }
  return null;
}

function isDocumentCookieExpr(expr: ts.Expression): boolean {
  if (ts.isPropertyAccessExpression(expr) && expr.name.text === 'cookie') {
    if (ts.isIdentifier(expr.expression) && expr.expression.text === 'document') return true;
    if (
      ts.isPropertyAccessExpression(expr.expression) &&
      ts.isIdentifier(expr.expression.expression) &&
      GLOBAL_RECEIVERS.has(expr.expression.expression.text) &&
      expr.expression.name.text === 'document'
    ) {
      return true;
    }
  }
  if (ts.isElementAccessExpression(expr)) {
    const key = getStaticStringValue(expr.argumentExpression);
    if (key === 'cookie' && ts.isIdentifier(expr.expression) && expr.expression.text === 'document') {
      return true;
    }
  }
  return false;
}

function isFetchReference(expr: ts.Expression): boolean {
  if (ts.isIdentifier(expr) && expr.text === 'fetch') return true;
  if (
    ts.isPropertyAccessExpression(expr) &&
    ts.isIdentifier(expr.expression) &&
    GLOBAL_RECEIVERS.has(expr.expression.text) &&
    expr.name.text === 'fetch'
  ) {
    return true;
  }
  if (
    ts.isElementAccessExpression(expr) &&
    ts.isIdentifier(expr.expression) &&
    GLOBAL_RECEIVERS.has(expr.expression.text) &&
    getStaticStringValue(expr.argumentExpression) === 'fetch'
  ) {
    return true;
  }
  return false;
}

function isInsideJsxAttributeOrText(node: ts.Node): boolean {
  let cur: ts.Node | undefined = node.parent;
  while (cur) {
    if (ts.isJsxAttribute(cur) || ts.isJsxText(cur)) return true;
    if (ts.isCallExpression(cur) || ts.isNewExpression(cur) || ts.isImportDeclaration(cur)) {
      return false;
    }
    cur = cur.parent;
  }
  return false;
}

function classifyModuleSpecifier(spec: string): { category: ViolationCategory; rule: string } | null {
  if (spec === 'axios' || spec.startsWith('axios/')) {
    return { category: 'axios', rule: `Forbidden axios import ("${spec}")` };
  }
  if (FORBIDDEN_API_CLIENT_MODULES.has(spec) || spec.startsWith('@aeo-nexus/api-client/')) {
    return { category: 'api-client', rule: `Forbidden API/HTTP client import ("${spec}")` };
  }
  if (FORBIDDEN_WS_SSE_MODULES.has(spec)) {
    const category: ViolationCategory = spec === 'eventsource' ? 'eventsource' : 'websocket';
    return { category, rule: `Forbidden real-time transport import ("${spec}")` };
  }
  if (
    FORBIDDEN_PAYMENT_MODULES.has(spec) ||
    spec.startsWith('@stripe/') ||
    spec.startsWith('@paypal/')
  ) {
    return { category: 'payment-sdk', rule: `Forbidden payment SDK import ("${spec}")` };
  }
  if (
    FORBIDDEN_UPLOAD_MODULES.has(spec) ||
    spec.startsWith('@aws-sdk/client-s3') ||
    spec.startsWith('@uploadthing/') ||
    spec.startsWith('@uppy/')
  ) {
    return { category: 'upload-operation', rule: `Forbidden upload/storage SDK import ("${spec}")` };
  }
  return null;
}

function isAssignmentOperator(kind: ts.SyntaxKind): boolean {
  return (
    kind === ts.SyntaxKind.EqualsToken ||
    kind === ts.SyntaxKind.PlusEqualsToken ||
    kind === ts.SyntaxKind.BarBarEqualsToken ||
    kind === ts.SyntaxKind.AmpersandAmpersandEqualsToken ||
    kind === ts.SyntaxKind.QuestionQuestionEqualsToken
  );
}

/**
 * AST-backed static runtime analysis for a single JS/TS/JSX/TSX source file.
 * Comments (// and /* *\/) are ignored automatically by the TypeScript parser,
 * and JSX text / disclosure prose is distinguished from executable runtime operations.
 */
export function analyzeSourceCode(
  fileLabel: string,
  sourceText: string,
): { violations: RuntimeViolation[]; externalStaticResources: ExternalStaticResource[] } {
  const sf = ts.createSourceFile(
    fileLabel,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(fileLabel),
  );

  const violations: RuntimeViolation[] = [];
  const externalStaticResources: ExternalStaticResource[] = [];

  const record = (category: ViolationCategory, rule: string, node: ts.Node) => {
    const { line, column } = getLineCol(sf, node.getStart(sf));
    violations.push({
      category,
      rule,
      file: fileLabel,
      line,
      column,
      snippet: getSnippet(sf, node),
    });
  };

  function visit(node: ts.Node) {
    // 1. Static ES module imports: import ... from '...'
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const hit = classifyModuleSpecifier(node.moduleSpecifier.text);
      if (hit) record(hit.category, hit.rule, node);
    }

    // 2. Call expressions: fetch(), axios(), require(), import(), localStorage.setItem(), loadStripe(), etc.
    if (ts.isCallExpression(node)) {
      const callee = node.expression;

      // Dynamic import('...')
      if (callee.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length >= 1) {
        const mod = getStaticStringValue(node.arguments[0]);
        if (mod) {
          const hit = classifyModuleSpecifier(mod);
          if (hit) record(hit.category, hit.rule, node);
        }
      }

      // CommonJS require('...')
      if (ts.isIdentifier(callee) && callee.text === 'require' && node.arguments.length >= 1) {
        const mod = getStaticStringValue(node.arguments[0]);
        if (mod) {
          const hit = classifyModuleSpecifier(mod);
          if (hit) record(hit.category, hit.rule, node);
        }
      }

      // fetch(...) / window.fetch(...) / globalThis.fetch(...) / fetch.call(...)
      if (isFetchReference(callee)) {
        record('fetch', 'Forbidden fetch() call', node);
      } else if (
        ts.isPropertyAccessExpression(callee) &&
        isFetchReference(callee.expression) &&
        ['call', 'apply', 'bind'].includes(callee.name.text)
      ) {
        record('fetch', `Forbidden fetch.${callee.name.text}() invocation`, node);
      }

      // axios(...) / axios.get(...) / Axios.create(...)
      if (ts.isIdentifier(callee) && (callee.text === 'axios' || callee.text === 'Axios')) {
        record('axios', `Forbidden ${callee.text}() call`, node);
      } else if (
        ts.isPropertyAccessExpression(callee) &&
        ts.isIdentifier(callee.expression) &&
        (callee.expression.text === 'axios' || callee.expression.text === 'Axios')
      ) {
        record('axios', `Forbidden ${callee.expression.text}.${callee.name.text}() call`, node);
      }

      // navigator.sendBeacon(...)
      if (
        ts.isPropertyAccessExpression(callee) &&
        callee.name.text === 'sendBeacon' &&
        ts.isIdentifier(callee.expression) &&
        callee.expression.text === 'navigator'
      ) {
        record('api-client', 'Forbidden navigator.sendBeacon() call', node);
      }

      // localStorage / sessionStorage write methods: setItem / removeItem / clear
      if (ts.isPropertyAccessExpression(callee)) {
        const storageObj = isStorageObject(callee.expression);
        if (storageObj && STORAGE_MUTATION_METHODS.has(callee.name.text)) {
          record('storage-write', `Forbidden ${storageObj}.${callee.name.text}() write`, node);
        }
      } else if (ts.isElementAccessExpression(callee)) {
        const storageObj = isStorageObject(callee.expression);
        const method = getStaticStringValue(callee.argumentExpression);
        if (storageObj && method && STORAGE_MUTATION_METHODS.has(method)) {
          record('storage-write', `Forbidden ${storageObj}['${method}']() write`, node);
        }
      }

      // cookieStore.set(...) / cookieStore.delete(...)
      if (
        ts.isPropertyAccessExpression(callee) &&
        ts.isIdentifier(callee.expression) &&
        callee.expression.text === 'cookieStore' &&
        (callee.name.text === 'set' || callee.name.text === 'delete')
      ) {
        record('cookie-write', `Forbidden cookieStore.${callee.name.text}() write`, node);
      }

      // Payment SDK calls: loadStripe(...), Stripe(...), window.Stripe(...)
      if (ts.isIdentifier(callee) && (callee.text === 'loadStripe' || callee.text === 'Stripe')) {
        record('payment-sdk', `Forbidden ${callee.text}() payment SDK call`, node);
      } else if (
        ts.isPropertyAccessExpression(callee) &&
        ts.isIdentifier(callee.expression) &&
        GLOBAL_RECEIVERS.has(callee.expression.text) &&
        (callee.name.text === 'Stripe' || callee.name.text === 'loadStripe')
      ) {
        record('payment-sdk', `Forbidden ${callee.expression.text}.${callee.name.text}() call`, node);
      }

      // Presigned URL / upload helper calls: getSignedUrl(...)
      if (ts.isIdentifier(callee) && callee.text === 'getSignedUrl') {
        record('upload-operation', 'Forbidden getSignedUrl() upload helper call', node);
      }

      // xhr.upload.addEventListener(...)
      if (
        ts.isPropertyAccessExpression(callee) &&
        ts.isPropertyAccessExpression(callee.expression) &&
        callee.expression.name.text === 'upload'
      ) {
        record('upload-operation', 'Forbidden XHR .upload listener/operation', node);
      }
    }

    // 3. Constructor expressions: new XMLHttpRequest(), new WebSocket(), new EventSource(), new Axios(), new Stripe(), new FormData(), new PutObjectCommand()
    if (ts.isNewExpression(node)) {
      const ctor = node.expression;
      const ctorName = ts.isIdentifier(ctor)
        ? ctor.text
        : ts.isPropertyAccessExpression(ctor) &&
            ts.isIdentifier(ctor.expression) &&
            GLOBAL_RECEIVERS.has(ctor.expression.text)
          ? ctor.name.text
          : null;

      if (ctorName === 'XMLHttpRequest') {
        record('xmlhttprequest', 'Forbidden new XMLHttpRequest()', node);
      } else if (ctorName === 'WebSocket') {
        record('websocket', 'Forbidden new WebSocket()', node);
      } else if (ctorName === 'EventSource') {
        record('eventsource', 'Forbidden new EventSource()', node);
      } else if (ctorName === 'Axios') {
        record('axios', 'Forbidden new Axios()', node);
      } else if (ctorName === 'Stripe' || ctorName === 'Razorpay') {
        record('payment-sdk', `Forbidden new ${ctorName}() payment SDK initialization`, node);
      } else if (ctorName && FORBIDDEN_UPLOAD_CONSTRUCTORS.has(ctorName)) {
        record('upload-operation', `Forbidden new ${ctorName}() upload operation`, node);
      }
    }

    // 4. Direct assignments: document.cookie = ..., localStorage.foo = ..., localStorage['foo'] = ..., xhr.upload.onprogress = ...
    if (ts.isBinaryExpression(node) && isAssignmentOperator(node.operatorToken.kind)) {
      const lhs = node.left;

      if (isDocumentCookieExpr(lhs)) {
        record('cookie-write', 'Forbidden document.cookie assignment', node);
      }

      if (ts.isPropertyAccessExpression(lhs) || ts.isElementAccessExpression(lhs)) {
        const storageObj = isStorageObject(lhs.expression);
        if (storageObj) {
          record('storage-write', `Forbidden direct ${storageObj} property assignment`, node);
        }

        if (
          ts.isPropertyAccessExpression(lhs) &&
          ts.isPropertyAccessExpression(lhs.expression) &&
          lhs.expression.name.text === 'upload'
        ) {
          record('upload-operation', 'Forbidden XHR .upload event handler assignment', node);
        }
      }
    }

    // 5. delete localStorage.foo / delete sessionStorage['foo']
    if (ts.isDeleteExpression(node)) {
      const target = node.expression;
      if (ts.isPropertyAccessExpression(target) || ts.isElementAccessExpression(target)) {
        const storageObj = isStorageObject(target.expression);
        if (storageObj) {
          record('storage-write', `Forbidden delete on ${storageObj}`, node);
        }
      }
    }

    // 6. Aliasing global fetch: const f = fetch / const f = window.fetch
    if (ts.isVariableDeclaration(node) && node.initializer && isFetchReference(node.initializer)) {
      record('fetch', 'Forbidden alias of global fetch', node);
    }

    // 7. process.env.NEXT_PUBLIC_API_URL / process.env['API_URL']
    if (ts.isPropertyAccessExpression(node)) {
      if (
        ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) &&
        node.expression.expression.text === 'process' &&
        node.expression.name.text === 'env' &&
        FORBIDDEN_ENV_VARS.has(node.name.text)
      ) {
        record('backend-url', `Forbidden backend env reference process.env.${node.name.text}`, node);
      }
    } else if (ts.isElementAccessExpression(node)) {
      const envKey = getStaticStringValue(node.argumentExpression);
      if (
        envKey &&
        FORBIDDEN_ENV_VARS.has(envKey) &&
        ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) &&
        node.expression.expression.text === 'process' &&
        node.expression.name.text === 'env'
      ) {
        record('backend-url', `Forbidden backend env reference process.env['${envKey}']`, node);
      }
    }

    // 8. String & template literals: backend API URLs, cloud upload endpoints, static external resources
    if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node)
    ) {
      const text = node.text;

      // Backend API URL detection (distinguishes executable URLs from static font links)
      if (/https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0):4000\b/i.test(text) || /\blocalhost:4000\b/i.test(text)) {
        record('backend-url', 'Forbidden backend API URL (localhost/127.0.0.1:4000)', node);
      } else if (/https?:\/\/[^/\s]+\/api\/v\d+\//i.test(text)) {
        record('backend-url', 'Forbidden versioned backend API URL', node);
      }

      // Direct cloud storage upload endpoints
      if (
        /r2\.cloudflarestorage\.com/i.test(text) ||
        /\.s3[.-][a-z0-9-]*\.?amazonaws\.com/i.test(text) ||
        /storage\.googleapis\.com\/upload\//i.test(text)
      ) {
        record('upload-operation', 'Forbidden cloud storage upload endpoint URL', node);
      }

      // Static external resource inventory (e.g., Google Fonts stylesheet in layout.tsx)
      if (/^https?:\/\//i.test(text) && isInsideJsxAttributeOrText(node)) {
        const { line } = getLineCol(sf, node.getStart(sf));
        const kind =
          text.includes('fonts.googleapis.com') || text.includes('fonts.gstatic.com')
            ? 'font-stylesheet'
            : 'external-link';
        externalStaticResources.push({ file: fileLabel, line, url: text, kind });
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sf);
  return { violations, externalStaticResources };
}

function walkDir(dir: string, exts: string[]): string[] {
  const found: string[] = [];
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...walkDir(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      found.push(full);
    }
  }
  return found.sort();
}

export function collectRuntimeFiles(appRoot: string): {
  runtimeFiles: string[];
  excludedEntries: Array<{ path: string; reason: string }>;
} {
  const runtimeFiles: string[] = [];
  const excludedEntries: Array<{ path: string; reason: string }> = [];

  for (const entry of fs.readdirSync(appRoot, { withFileTypes: true })) {
    const full = path.join(appRoot, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') {
        excludedEntries.push({ path: 'node_modules/', reason: 'Third-party installed packages' });
      } else if (entry.name === '.next') {
        excludedEntries.push({ path: '.next/', reason: 'Generated Next.js build/dev cache' });
      } else if (entry.name === '.turbo') {
        excludedEntries.push({ path: '.turbo/', reason: 'Turborepo execution logs/cache' });
      } else if (entry.name === 'scripts') {
        excludedEntries.push({
          path: 'scripts/',
          reason: 'Verification/test scripts (non-runtime tooling)',
        });
      } else if (entry.name === 'src') {
        runtimeFiles.push(...walkDir(full, RUNTIME_JS_TS_EXTS));
      } else {
        runtimeFiles.push(...walkDir(full, RUNTIME_JS_TS_EXTS));
      }
    } else {
      if (entry.name === 'next-env.d.ts') {
        excludedEntries.push({
          path: 'next-env.d.ts',
          reason: 'Next.js auto-generated ambient TypeScript declarations (no runtime code)',
        });
      } else if (RUNTIME_JS_TS_EXTS.some((ext) => entry.name.endsWith(ext))) {
        runtimeFiles.push(full);
      } else {
        excludedEntries.push({
          path: entry.name,
          reason: 'Non-JS/TS configuration, metadata, or build cache file',
        });
      }
    }
  }

  return {
    runtimeFiles: runtimeFiles.sort(),
    excludedEntries: excludedEntries.sort((a, b) => a.path.localeCompare(b.path)),
  };
}

export function scanAdminWeb(appRoot = path.resolve(__dirname, '..')): ScanReport {
  const checks: CheckResult[] = [];
  const check = (name: string, passed: boolean, details?: string) => {
    checks.push({ name, passed, details });
  };
  const relPath = (full: string) => path.relative(appRoot, full).replace(/\\/g, '/');

  // 1. Required routes & core files
  const requiredFiles = [
    'src/app/layout.tsx',
    'src/app/globals.css',
    'src/app/not-found.tsx',
    'src/app/error.tsx',
    'src/app/page.tsx',
    'src/app/customers/page.tsx',
    'src/app/customers/[customerId]/page.tsx',
    'src/app/agencies/page.tsx',
    'src/app/agencies/[agencyId]/page.tsx',
    'src/app/projects/page.tsx',
    'src/app/projects/[projectId]/page.tsx',
    'src/app/studios/page.tsx',
    'src/app/studios/[slug]/page.tsx',
    'src/app/subscriptions/page.tsx',
    'src/app/subscriptions/[subscriptionId]/page.tsx',
    'src/app/content/page.tsx',
    'src/app/content/[contentId]/page.tsx',
    'src/app/support/page.tsx',
    'src/app/support/[ticketId]/page.tsx',
    'src/app/activity/page.tsx',
    'src/app/team/page.tsx',
    'src/app/notifications/page.tsx',
    'src/app/settings/page.tsx',
    'src/app/login/page.tsx',
    'src/app/forgot-password/page.tsx',
    'src/app/access-denied/page.tsx',
    'src/app/session-expired/page.tsx',
    // Legacy compatibility redirects
    'src/app/users/page.tsx',
    'src/app/workspaces/page.tsx',
    'src/app/billing/page.tsx',
    'src/app/moderation/page.tsx',
    'src/app/audit-logs/page.tsx',
    'src/app/ai-jobs/page.tsx',
    'src/app/providers/page.tsx',
    'src/app/reports/page.tsx',
    // Core architecture
    'src/components/layout/admin-shell.tsx',
    'src/components/auth/admin-auth-shell.tsx',
    'src/components/common/admin-icons.tsx',
    'src/components/common/preview-state-bar.tsx',
    'src/context/admin-preview-context.tsx',
    'src/fixtures/admin-fixtures.ts',
  ];

  const missingFiles = requiredFiles.filter((f) => !fs.existsSync(path.join(appRoot, f)));
  check(
    `All ${requiredFiles.length} required Stage F5 routes and source files exist`,
    missingFiles.length === 0,
    missingFiles.length ? `Missing: ${missingFiles.join(', ')}` : undefined,
  );

  // 2. AST-backed runtime network / API / storage / cookie / payment / upload scan
  const { runtimeFiles, excludedEntries } = collectRuntimeFiles(appRoot);
  const allViolations: RuntimeViolation[] = [];
  const allExternalStaticResources: ExternalStaticResource[] = [];

  for (const file of runtimeFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = relPath(file);
    const { violations, externalStaticResources } = analyzeSourceCode(rel, content);
    allViolations.push(...violations);
    allExternalStaticResources.push(...externalStaticResources);
  }

  const categories: Array<{ category: ViolationCategory; label: string }> = [
    { category: 'fetch', label: 'fetch() calls or aliases' },
    { category: 'axios', label: 'axios / Axios imports or calls' },
    { category: 'xmlhttprequest', label: 'XMLHttpRequest usage' },
    { category: 'websocket', label: 'WebSocket connections or WS client imports' },
    { category: 'eventsource', label: 'EventSource / SSE connections' },
    { category: 'api-client', label: 'API/HTTP client imports or sendBeacon' },
    { category: 'backend-url', label: 'Backend API URLs or env variables' },
    { category: 'storage-write', label: 'localStorage / sessionStorage writes' },
    { category: 'cookie-write', label: 'document.cookie / cookieStore writes' },
    { category: 'payment-sdk', label: 'Stripe / payment SDK imports or initialization' },
    { category: 'upload-operation', label: 'File upload operations (FormData/S3/R2/XHR upload)' },
  ];

  for (const { category, label } of categories) {
    const hits = allViolations.filter((v) => v.category === category);
    check(
      `AST Runtime Audit: zero ${label}`,
      hits.length === 0,
      hits.length
        ? hits.map((h) => `${h.file}:${h.line}:${h.column} (${h.rule})`).join('; ')
        : undefined,
    );
  }

  // 3. Design tokens, legacy purple removal & Tailwind v3/v4 validity
  const srcRoot = path.join(appRoot, 'src');
  const tsFiles = walkDir(srcRoot, ['.ts', '.tsx']);
  const allStyleAndTsFiles = walkDir(srcRoot, ['.ts', '.tsx', '.css']);

  const forbiddenStylePatterns: Array<{ label: string; regex: RegExp }> = [
    {
      label: 'Legacy purple hex (#3563F6/#6554E8/#667eea/#764ba2/#EEF0FF)',
      regex: /#(3563F6|6554E8|667eea|764ba2|EEF0FF)/i,
    },
    { label: 'Generic gradient (bg-gradient-to-*)', regex: /\bbg-gradient-to-[a-z]+\b/ },
    {
      label:
        'Invalid Tailwind v4 class (shadow-xs/backdrop-blur-xs/animate-in/focus:outline-hidden/h-9.5)',
      regex: /\b(shadow-xs|backdrop-blur-xs|animate-in|focus:outline-hidden|h-9\.5)\b/,
    },
  ];

  for (const { label, regex } of forbiddenStylePatterns) {
    const hits: string[] = [];
    for (const file of allStyleAndTsFiles) {
      const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (regex.test(line)) hits.push(`${relPath(file)}:${idx + 1}`);
      });
    }
    check(`Design hygiene: zero ${label}`, hits.length === 0, hits.join(', '));
  }

  // 4. Nested interactive element check (<Link>...<Button or <a>...<Button)
  const nestedInteractiveHits: string[] = [];
  for (const file of tsFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (/<(Link|a)\b[^>]*>(?:(?!<\/\1>)[\s\S])*?<Button\b/.test(content)) {
      nestedInteractiveHits.push(relPath(file));
    }
  }
  check(
    'No <Button> nested inside <Link> or <a>',
    nestedInteractiveHits.length === 0,
    nestedInteractiveHits.join(', '),
  );

  // 5. No invented dollar figures in subscriptions or fixtures
  const pricingFiles = [
    'src/app/subscriptions/page.tsx',
    'src/app/subscriptions/[subscriptionId]/page.tsx',
    'src/fixtures/admin-fixtures.ts',
  ];
  const dollarHits: string[] = [];
  for (const rel of pricingFiles) {
    const full = path.join(appRoot, rel);
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (/\$\d/.test(line)) dollarHits.push(`${rel}:${idx + 1}`);
    });
  }
  check(
    'Zero fabricated dollar figures ($\\d) in subscriptions and fixtures',
    dollarHits.length === 0,
    dollarHits.join(', '),
  );

  // 6. Canonical Studio Registry usage
  const studiosListSrc = fs.readFileSync(path.join(appRoot, 'src/app/studios/page.tsx'), 'utf8');
  const studioDetailSrc = fs.readFileSync(
    path.join(appRoot, 'src/app/studios/[slug]/page.tsx'),
    'utf8',
  );
  check(
    'Studios catalog imports canonical ALL_STUDIOS and STUDIO_PILLARS from @aeo-nexus/ui',
    studiosListSrc.includes('ALL_STUDIOS') &&
      studiosListSrc.includes('STUDIO_PILLARS') &&
      studiosListSrc.includes("'@aeo-nexus/ui'"),
  );
  check(
    'Studio detail imports getStudioBySlug and StudioWorkspaceDispatcher from @aeo-nexus/ui',
    studioDetailSrc.includes('getStudioBySlug') &&
      studioDetailSrc.includes('StudioWorkspaceDispatcher') &&
      studioDetailSrc.includes("'@aeo-nexus/ui'"),
  );

  // 7. Layout & Shell Accessibility / Theming checks
  const layoutSrc = fs.readFileSync(path.join(appRoot, 'src/app/layout.tsx'), 'utf8');
  check(
    'Root layout mounts SkipToContentLink, ThemeScript, ThemeProvider, ToastProvider, AdminPreviewProvider',
    layoutSrc.includes('SkipToContentLink') &&
      layoutSrc.includes('ThemeScript') &&
      layoutSrc.includes('ThemeProvider') &&
      layoutSrc.includes('ToastProvider') &&
      layoutSrc.includes('AdminPreviewProvider'),
  );

  const shellSrc = fs.readFileSync(
    path.join(appRoot, 'src/components/layout/admin-shell.tsx'),
    'utf8',
  );
  check(
    'AdminShell includes useFocusTrap, CommandPalette, ThemeToggle, aria-current, and #main-content',
    shellSrc.includes('useFocusTrap') &&
      shellSrc.includes('CommandPalette') &&
      shellSrc.includes('ThemeToggle') &&
      shellSrc.includes('aria-current') &&
      shellSrc.includes('id="main-content"'),
  );

  // 8. Honest Frontend-Only Disclosures
  const loginSrc = fs.readFileSync(path.join(appRoot, 'src/app/login/page.tsx'), 'utf8');
  const subsSrc = fs.readFileSync(path.join(appRoot, 'src/app/subscriptions/page.tsx'), 'utf8');
  const activitySrc = fs.readFileSync(path.join(appRoot, 'src/app/activity/page.tsx'), 'utf8');
  const supportDetailSrc = fs.readFileSync(
    path.join(appRoot, 'src/app/support/[ticketId]/page.tsx'),
    'utf8',
  );
  const settingsSrc = fs.readFileSync(path.join(appRoot, 'src/app/settings/page.tsx'), 'utf8');

  check(
    'Login page discloses UI preview / no backend session',
    /preview/i.test(loginSrc) && /no (live |real |backend )?(auth|session)/i.test(loginSrc),
  );
  check(
    'Subscriptions page discloses non-live billing / TBD pricing',
    /TBD/i.test(subsSrc) && /Stripe/i.test(subsSrc),
  );
  check(
    'Activity page discloses read-only fixture audit records',
    /read-only/i.test(activitySrc) && /fixture/i.test(activitySrc),
  );
  check(
    'Support detail discloses fixture conversation / no external email delivery',
    /fixture/i.test(supportDetailSrc) && /email/i.test(supportDetailSrc),
  );
  check('Settings page marks Email & Integrations as Not Connected', /Not Connected/.test(settingsSrc));

  return {
    scannedRuntimeFiles: runtimeFiles.map(relPath),
    excludedEntries,
    violations: allViolations,
    externalStaticResources: allExternalStaticResources,
    checks,
  };
}

if (require.main === module) {
  const report = scanAdminWeb();
  console.log(
    `\nStage F5.1 Admin Portal AST Static Verification (${report.scannedRuntimeFiles.length} runtime JS/TS files scanned)\n`,
  );

  console.log('Scanned runtime files:');
  for (const f of report.scannedRuntimeFiles) {
    console.log(`  - ${f}`);
  }

  console.log('\nExcluded entries:');
  for (const ex of report.excludedEntries) {
    console.log(`  - ${ex.path} (${ex.reason})`);
  }

  console.log('\nStatic external resource references (non-API):');
  if (report.externalStaticResources.length === 0) {
    console.log('  - None');
  } else {
    for (const res of report.externalStaticResources) {
      console.log(`  - ${res.file}:${res.line} [${res.kind}] ${res.url}`);
    }
  }

  console.log('\nChecks:');
  let failed = 0;
  for (const r of report.checks) {
    const tag = r.passed ? 'PASS' : 'FAIL';
    console.log(`  [${tag}] ${r.name}${r.details ? ` — ${r.details}` : ''}`);
    if (!r.passed) failed++;
  }

  console.log(
    `\nSummary: ${report.checks.length - failed}/${report.checks.length} checks passed, ${report.violations.length} runtime violations found.`,
  );
  if (failed > 0) {
    process.exit(1);
  }
}

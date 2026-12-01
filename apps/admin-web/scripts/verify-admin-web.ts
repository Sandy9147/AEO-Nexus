import * as fs from 'node:fs';
import * as path from 'node:path';

const APP_ROOT = path.resolve(__dirname, '..');
const SRC_ROOT = path.join(APP_ROOT, 'src');

interface CheckResult {
  name: string;
  passed: boolean;
  details?: string;
}

const results: CheckResult[] = [];

function check(name: string, passed: boolean, details?: string) {
  results.push({ name, passed, details });
}

function walkFiles(dir: string, exts: string[]): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      found.push(full);
    }
  }
  return found.sort();
}

function relPath(full: string): string {
  return path.relative(APP_ROOT, full).replace(/\\/g, '/');
}

// 1. Required routes & files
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

const missingFiles = requiredFiles.filter((f) => !fs.existsSync(path.join(APP_ROOT, f)));
check(
  `All ${requiredFiles.length} required Stage F5 routes and source files exist`,
  missingFiles.length === 0,
  missingFiles.length ? `Missing: ${missingFiles.join(', ')}` : undefined,
);

const tsFiles = walkFiles(SRC_ROOT, ['.ts', '.tsx']);
const allStyleAndTsFiles = walkFiles(SRC_ROOT, ['.ts', '.tsx', '.css']);

// 2. Network, API, Storage, Auth & Payment prohibition audit
const forbiddenNetworkPatterns: Array<{ label: string; regex: RegExp }> = [
  { label: 'fetch(', regex: /\bfetch\s*\(/ },
  { label: 'axios', regex: /\baxios\b/ },
  { label: 'XMLHttpRequest', regex: /\bXMLHttpRequest\b/ },
  { label: 'WebSocket', regex: /\bWebSocket\b/ },
  { label: 'EventSource', regex: /\bEventSource\b/ },
  { label: '@aeo-nexus/api-client', regex: /@aeo-nexus\/api-client/ },
  { label: 'NEXT_PUBLIC_API_URL', regex: /NEXT_PUBLIC_API_URL/ },
  { label: 'localhost:4000', regex: /localhost:4000/ },
  { label: 'localStorage', regex: /\blocalStorage\b/ },
  { label: 'sessionStorage', regex: /\bsessionStorage\b/ },
  { label: 'document.cookie', regex: /\bdocument\.cookie\b/ },
  { label: 'Stripe SDK', regex: /@stripe\/|loadStripe\s*\(/ },
];

for (const { label, regex } of forbiddenNetworkPatterns) {
  const hits: string[] = [];
  for (const file of tsFiles) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (regex.test(line)) {
        hits.push(`${relPath(file)}:${idx + 1}`);
      }
    });
  }
  check(`Zero occurrences of ${label} in apps/admin-web/src`, hits.length === 0, hits.join(', '));
}

// 3. Design tokens, legacy purple removal & Tailwind v3/v4 validity
const forbiddenStylePatterns: Array<{ label: string; regex: RegExp }> = [
  { label: 'Legacy purple hex (#3563F6/#6554E8/#667eea/#764ba2/#EEF0FF)', regex: /#(3563F6|6554E8|667eea|764ba2|EEF0FF)/i },
  { label: 'Generic gradient (bg-gradient-to-*)', regex: /\bbg-gradient-to-[a-z]+\b/ },
  { label: 'Invalid Tailwind v4 class (shadow-xs/backdrop-blur-xs/animate-in/focus:outline-hidden/h-9.5)', regex: /\b(shadow-xs|backdrop-blur-xs|animate-in|focus:outline-hidden|h-9\.5)\b/ },
];

for (const { label, regex } of forbiddenStylePatterns) {
  const hits: string[] = [];
  for (const file of allStyleAndTsFiles) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (regex.test(line)) {
        hits.push(`${relPath(file)}:${idx + 1}`);
      }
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
  const full = path.join(APP_ROOT, rel);
  const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/\$\d/.test(line)) {
      dollarHits.push(`${rel}:${idx + 1}`);
    }
  });
}
check(
  'Zero fabricated dollar figures ($\\d) in subscriptions and fixtures',
  dollarHits.length === 0,
  dollarHits.join(', '),
);

// 6. Canonical Studio Registry usage
const studiosListSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/studios/page.tsx'), 'utf8');
const studioDetailSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/studios/[slug]/page.tsx'), 'utf8');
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
const layoutSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/layout.tsx'), 'utf8');
check(
  'Root layout mounts SkipToContentLink, ThemeScript, ThemeProvider, ToastProvider, AdminPreviewProvider',
  layoutSrc.includes('SkipToContentLink') &&
    layoutSrc.includes('ThemeScript') &&
    layoutSrc.includes('ThemeProvider') &&
    layoutSrc.includes('ToastProvider') &&
    layoutSrc.includes('AdminPreviewProvider'),
);

const shellSrc = fs.readFileSync(path.join(APP_ROOT, 'src/components/layout/admin-shell.tsx'), 'utf8');
check(
  'AdminShell includes useFocusTrap, CommandPalette, ThemeToggle, aria-current, and #main-content',
  shellSrc.includes('useFocusTrap') &&
    shellSrc.includes('CommandPalette') &&
    shellSrc.includes('ThemeToggle') &&
    shellSrc.includes('aria-current') &&
    shellSrc.includes('id="main-content"'),
);

// 8. Honest Frontend-Only Disclosures
const loginSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/login/page.tsx'), 'utf8');
const subsSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/subscriptions/page.tsx'), 'utf8');
const activitySrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/activity/page.tsx'), 'utf8');
const supportDetailSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/support/[ticketId]/page.tsx'), 'utf8');
const settingsSrc = fs.readFileSync(path.join(APP_ROOT, 'src/app/settings/page.tsx'), 'utf8');

check('Login page discloses UI preview / no backend session', /preview/i.test(loginSrc) && /no (live |real |backend )?(auth|session)/i.test(loginSrc));
check('Subscriptions page discloses non-live billing / TBD pricing', /TBD/i.test(subsSrc) && /Stripe/i.test(subsSrc));
check('Activity page discloses read-only fixture audit records', /read-only/i.test(activitySrc) && /fixture/i.test(activitySrc));
check('Support detail discloses fixture conversation / no external email delivery', /fixture/i.test(supportDetailSrc) && /email/i.test(supportDetailSrc));
check('Settings page marks Email & Integrations as Not Connected', /Not Connected/.test(settingsSrc));

// Print Report
let failed = 0;
console.log(`\nStage F5 Admin Portal Static Verification (${tsFiles.length} TS/TSX files scanned)\n`);
for (const r of results) {
  const tag = r.passed ? 'PASS' : 'FAIL';
  console.log(`  [${tag}] ${r.name}${r.details ? ` — ${r.details}` : ''}`);
  if (!r.passed) failed++;
}
console.log(`\nSummary: ${results.length - failed}/${results.length} checks passed.`);
if (failed > 0) {
  process.exit(1);
}

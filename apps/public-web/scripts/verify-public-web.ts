import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import { ALL_STUDIOS } from '@aeo-nexus/ui';
import {
  FAQ_ITEMS,
  PRICING_COMPARISON_ROWS,
  PRICING_TIERS,
  SAMPLE_RESOURCES,
  SOLUTION_BLUEPRINTS,
} from '../src/fixtures/public-content';

const SRC_DIR = path.resolve(__dirname, '../src');

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx') || entry.name.endsWith('.css')) {
      out.push(full);
    }
  }
  return out;
}

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✓ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ FAIL: ${name}`);
    console.error('   ', err instanceof Error ? err.message : String(err));
    failed++;
  }
}

console.log('========================================================================');
console.log('  AEO Nexus — Stage F2 Public Website Verification Suite');
console.log('========================================================================\n');

const allFiles = walkFiles(SRC_DIR);

test('1. Zero legacy off-brand hex codes or AI gradients across apps/public-web/src', () => {
  const forbidden = [
    '#3563F6',
    '#6554E8',
    '#F7F9FC',
    '#EAF0FF',
    '#EEF0FF',
    '#1e1b4b',
    'bg-gradient-to-',
    '--violet:',
    'animate-in',
    'backdrop-blur-xs',
    'focus:outline-hidden',
    'shadow-xs',
  ];
  for (const file of allFiles) {
    const src = fs.readFileSync(file, 'utf-8');
    for (const token of forbidden) {
      assert.ok(
        !src.includes(token),
        `Forbidden design token "${token}" found in ${path.relative(SRC_DIR, file)}`,
      );
    }
  }
});

test('2. Zero nested <Button> inside <Link> or <a> across apps/public-web/src', () => {
  const nestedButtonPattern = /<(?:Link|a)\b[^>]*>\s*<Button\b/g;
  for (const file of allFiles) {
    const src = fs.readFileSync(file, 'utf-8');
    assert.ok(
      !nestedButtonPattern.test(src),
      `Invalid interactive nesting (<Button> inside <Link>/<a>) found in ${path.relative(SRC_DIR, file)}`,
    );
  }
});

test('3. All required Stage F2 public routes exist as App Router pages', () => {
  const requiredPages = [
    'app/page.tsx',
    'app/about/page.tsx',
    'app/platform/page.tsx',
    'app/features/page.tsx',
    'app/why-aeo-nexus/page.tsx',
    'app/contact/page.tsx',
    'app/faq/page.tsx',
    'app/studios/page.tsx',
    'app/studios/[slug]/page.tsx',
    'app/apps/page.tsx',
    'app/apps/[slug]/page.tsx',
    'app/solutions/page.tsx',
    'app/solutions/[industry]/page.tsx',
    'app/agency/page.tsx',
    'app/pricing/page.tsx',
    'app/resources/page.tsx',
    'app/resources/[slug]/page.tsx',
    'app/blog/page.tsx',
    'app/blog/[slug]/page.tsx',
    'app/docs/page.tsx',
    'app/support/page.tsx',
    'app/security/page.tsx',
    'app/legal/privacy/page.tsx',
    'app/legal/terms/page.tsx',
    'app/legal/cookies/page.tsx',
    'app/login/page.tsx',
    'app/register/page.tsx',
    'app/not-found.tsx',
    'app/error.tsx',
    'app/robots.ts',
    'app/sitemap.ts',
  ];

  for (const rel of requiredPages) {
    assert.ok(fs.existsSync(path.join(SRC_DIR, rel)), `Missing required route file: src/${rel}`);
  }
});

test('4. All 6 required capability solution slugs + 4 industry blueprints exist and reference valid canonical studios', () => {
  const requiredSlugs = [
    'ai-agents',
    'ai-workflows',
    'business-automation',
    'content-and-marketing',
    'research-and-productivity',
    'seo-and-aeo',
    'saas',
    'ecommerce',
    'healthcare',
    'professional-services',
  ];
  const studioSlugs = new Set(ALL_STUDIOS.map((s) => s.slug));
  for (const slug of requiredSlugs) {
    const found = SOLUTION_BLUEPRINTS.find((s) => s.slug === slug);
    assert.ok(found, `Missing solution blueprint for slug "${slug}"`);
    for (const refSlug of found.relatedStudioSlugs) {
      assert.ok(
        studioSlugs.has(refSlug),
        `Solution "${slug}" references unknown studio slug "${refSlug}"`,
      );
    }
  }
});

test('5. Canonical 28-studio registry is intact and all sample resources reference valid studios', () => {
  assert.strictEqual(ALL_STUDIOS.length, 28);
  const studioSlugs = new Set(ALL_STUDIOS.map((s) => s.slug));
  assert.ok(SAMPLE_RESOURCES.length >= 3);
  for (const item of SAMPLE_RESOURCES) {
    assert.ok(
      item.type.includes('Sample') || item.type === 'Architecture Note',
      `Resource "${item.slug}" must be honestly labeled as sample/architecture content`,
    );
    for (const refSlug of item.relatedStudioSlugs) {
      assert.ok(studioSlugs.has(refSlug), `Resource "${item.slug}" references invalid studio "${refSlug}"`);
    }
  }
});

test('6. Pricing tiers do not invent final dollar amounts and include comparison + FAQs', () => {
  assert.strictEqual(PRICING_TIERS.length, 3);
  for (const tier of PRICING_TIERS) {
    assert.ok(!tier.priceLabel.includes('$'), `Pricing tier "${tier.name}" must not invent dollar prices`);
  }
  assert.ok(PRICING_COMPARISON_ROWS.length >= 5);
  assert.ok(FAQ_ITEMS.length >= 8);
});

test('7. Every internal href in public-web resolves to a valid implemented route', () => {
  const validStaticPaths = new Set([
    '/',
    '/about',
    '/platform',
    '/features',
    '/why-aeo-nexus',
    '/contact',
    '/faq',
    '/studios',
    '/apps',
    '/solutions',
    '/agency',
    '/pricing',
    '/resources',
    '/blog',
    '/docs',
    '/support',
    '/security',
    '/legal/privacy',
    '/legal/terms',
    '/legal/cookies',
    '/login',
    '/register',
  ]);
  const validDynamicPaths = new Set([
    ...ALL_STUDIOS.map((s) => s.route),
    ...SOLUTION_BLUEPRINTS.map((s) => `/solutions/${s.slug}`),
    ...SAMPLE_RESOURCES.map((r) => `/resources/${r.slug}`),
    ...SAMPLE_RESOURCES.map((r) => `/blog/${r.slug}`),
  ]);

  const hrefPattern = /href=["'](\/[a-z0-9/-]*)["']/g;
  for (const file of allFiles) {
    const src = fs.readFileSync(file, 'utf-8');
    let match: RegExpExecArray | null;
    while ((match = hrefPattern.exec(src)) !== null) {
      const target = match[1];
      if (target === '/sitemap.xml') continue;
      assert.ok(
        validStaticPaths.has(target) || validDynamicPaths.has(target),
        `Dead internal href="${target}" found in ${path.relative(SRC_DIR, file)}`,
      );
    }
  }
});

test('8. Zero premature backend API calls or fake session/token writes across apps/public-web/src', () => {
  const forbiddenPatterns = [
    /\bfetch\s*\(/,
    /@aeo-nexus\/api-client/,
    /NEXT_PUBLIC_API_URL/,
    /localhost:4000/,
    /\bXMLHttpRequest\b/,
    /\baxios\b/,
    /localStorage\.setItem/,
    /sessionStorage\.setItem/,
  ];

  for (const file of allFiles) {
    const src = fs.readFileSync(file, 'utf-8');
    for (const pattern of forbiddenPatterns) {
      assert.ok(
        !pattern.test(src),
        `Premature backend/storage call matching ${pattern} found in ${path.relative(SRC_DIR, file)}`,
      );
    }
  }
});

test('9. Registration and Contact pages implement honest frontend-only validation and preview disclosures', () => {
  const registerSrc = fs.readFileSync(path.join(SRC_DIR, 'app/register/page.tsx'), 'utf-8');
  const contactSrc = fs.readFileSync(path.join(SRC_DIR, 'app/contact/page.tsx'), 'utf-8');

  assert.ok(registerSrc.includes('Frontend-Only Preview Notice'));
  assert.ok(registerSrc.includes('POST /auth/register'));
  assert.ok(registerSrc.includes('noValidate'));
  assert.ok(registerSrc.includes('confirmPassword'));
  assert.ok(registerSrc.includes('role="status"'));

  assert.ok(contactSrc.includes('Frontend Preview Notice'));
  assert.ok(contactSrc.includes('POST /public/contact'));
  assert.ok(contactSrc.includes('noValidate'));
  assert.ok(contactSrc.includes('role="status"'));
});

test('10. Navigation, mobile drawer, keyboard accessibility, and Light/Dark theme plumbing are wired', () => {
  const layoutSrc = fs.readFileSync(path.join(SRC_DIR, 'app/layout.tsx'), 'utf-8');
  const headerSrc = fs.readFileSync(path.join(SRC_DIR, 'components/layout/public-header.tsx'), 'utf-8');

  assert.ok(layoutSrc.includes('<ThemeScript'));
  assert.ok(layoutSrc.includes('<ThemeProvider>'));
  assert.ok(layoutSrc.includes('<SkipToContentLink'));

  assert.ok(headerSrc.includes('<ThemeToggle'));
  assert.ok(headerSrc.includes('useFocusTrap'));
  assert.ok(headerSrc.includes('role="dialog"'));
  assert.ok(headerSrc.includes('aria-modal="true"'));
  assert.ok(headerSrc.includes('aria-expanded='));
  assert.ok(headerSrc.includes('aria-current='));
  assert.ok(headerSrc.includes("e.key === 'Escape'"));
  assert.ok(headerSrc.includes("e.key === 'ArrowDown'"));
});

console.log('\n========================================================================');
console.log(`Results: ${passed} PASSED, ${failed} FAILED out of ${passed + failed} checks.`);
console.log('========================================================================');

if (failed > 0) {
  process.exitCode = 1;
}

import * as fs from 'node:fs';
import * as path from 'node:path';

const APP_ROOT = path.resolve(__dirname, '..');
const SRC_ROOT = path.join(APP_ROOT, 'src');

function walk(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(ts|tsx|css)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const REQUIRED_ROUTES = [
  'src/app/page.tsx',
  'src/app/login/page.tsx',
  'src/app/not-found.tsx',
  'src/app/error.tsx',
  'src/app/clients/page.tsx',
  'src/app/clients/[clientId]/page.tsx',
  'src/app/onboarding/page.tsx',
  'src/app/workspaces/page.tsx',
  'src/app/projects/page.tsx',
  'src/app/projects/[projectId]/page.tsx',
  'src/app/tasks/page.tsx',
  'src/app/team/page.tsx',
  'src/app/services/page.tsx',
  'src/app/proposals/page.tsx',
  'src/app/reports/page.tsx',
  'src/app/studios/page.tsx',
  'src/app/studios/[slug]/page.tsx',
  'src/app/assets/page.tsx',
  'src/app/notifications/page.tsx',
  'src/app/billing/page.tsx',
  'src/app/settings/page.tsx',
  'src/app/campaigns/page.tsx',
  'src/app/automations/page.tsx',
  'src/app/integrations/page.tsx',
];

let passed = 0;
let failed = 0;

function check(label: string, cond: boolean, detail?: string) {
  if (cond) {
    passed += 1;
    console.log(`PASS: ${label}`);
  } else {
    failed += 1;
    console.error(`FAIL: ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

const missingRoutes = REQUIRED_ROUTES.filter((rel) => !fs.existsSync(path.join(APP_ROOT, rel)));
check(
  `All ${REQUIRED_ROUTES.length} required Agency Portal routes exist`,
  missingRoutes.length === 0,
  missingRoutes.join(', '),
);

const allSrcFiles = walk(SRC_ROOT).map((full) => ({
  rel: path.relative(APP_ROOT, full).replace(/\\/g, '/'),
  text: fs.readFileSync(full, 'utf8'),
}));

// 2. Network & auth storage audit across ENTIRE apps/agency-web/src
const forbiddenNetRegex =
  /\b(fetch\s*\(|axios\b|XMLHttpRequest\b|WebSocket\b|EventSource\b|getApiClient\s*\(|@aeo-nexus\/api-client|localStorage\.(getItem|setItem|removeItem|clear)|sessionStorage\.(getItem|setItem|removeItem|clear)|@stripe\/|NEXT_PUBLIC_API_URL)/;
const netHits = allSrcFiles.filter((f) => forbiddenNetRegex.test(f.text)).map((f) => f.rel);
check(
  `Zero runtime network calls, API clients, WebSocket/EventSource, Stripe SDK, or auth storage calls across all ${allSrcFiles.length} src files`,
  netHits.length === 0,
  netHits.join(', '),
);

// 3. Forbidden purple/legacy hexes & generic AI gradients
const forbiddenStyleRegex = /(#3563F6|#6554E8|#667eea|#764ba2|#EEF0FF|bg-gradient-to-)/i;
const styleHits = allSrcFiles.filter((f) => forbiddenStyleRegex.test(f.text)).map((f) => f.rel);
check('Zero legacy purple/blue hexes or generic bg-gradient-to-* classes', styleHits.length === 0, styleHits.join(', '));

// 4. Invalid Tailwind v4 utility classes
const invalidTwRegex = /\b(shadow-xs|backdrop-blur-xs|animate-in|focus:outline-hidden|h-9\.5)\b/;
const twHits = allSrcFiles.filter((f) => invalidTwRegex.test(f.text)).map((f) => f.rel);
check('Zero invalid Tailwind v4 utility classes', twHits.length === 0, twHits.join(', '));

// 5. Zero nested <Button> inside <Link> or <a>
const nestedLinkBtn = /<Link\b[^>]*>(?:(?!<\/Link>)[\s\S])*?<Button\b/;
const nestedAnchorBtn = /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<Button\b/;
const nestedHits = allSrcFiles
  .filter((f) => nestedLinkBtn.test(f.text) || nestedAnchorBtn.test(f.text))
  .map((f) => f.rel);
check('Zero <Button> nested inside <Link> or <a>', nestedHits.length === 0, nestedHits.join(', '));

// 6. Zero invented dollar pricing in billing & services
const billingText = fs.readFileSync(path.join(APP_ROOT, 'src/app/billing/page.tsx'), 'utf8');
const servicesText = fs.readFileSync(path.join(APP_ROOT, 'src/app/services/page.tsx'), 'utf8');
const fixturesText = fs.readFileSync(path.join(APP_ROOT, 'src/fixtures/agency-fixtures.ts'), 'utf8');
check(
  'Zero invented dollar prices in billing, services, and fixtures',
  !/\$\s*\d/.test(billingText) && !/\$\s*\d/.test(servicesText) && !/\$\s*\d/.test(fixturesText),
);

// 7. Root layout accessibility & theme plumbing
const layoutText = fs.readFileSync(path.join(APP_ROOT, 'src/app/layout.tsx'), 'utf8');
check(
  'Root layout wires SkipToContentLink, ThemeScript, ThemeProvider, ToastProvider, and AgencyPreviewProvider',
  layoutText.includes('SkipToContentLink') &&
    layoutText.includes('ThemeScript') &&
    layoutText.includes('ThemeProvider') &&
    layoutText.includes('ToastProvider') &&
    layoutText.includes('AgencyPreviewProvider'),
);

// 8. AgencyShell accessibility, mobile drawer focus trap, client switcher, command palette, theme toggle
const shellText = fs.readFileSync(path.join(APP_ROOT, 'src/components/layout/agency-shell.tsx'), 'utf8');
check(
  'AgencyShell wires useFocusTrap, CommandPalette, ThemeToggle, desktop+mobile client switcher, aria-current, and main-content landmark',
  shellText.includes('useFocusTrap') &&
    shellText.includes('CommandPalette') &&
    shellText.includes('ThemeToggle') &&
    shellText.includes('desktop-client-switcher') &&
    shellText.includes('mobile-client-switcher') &&
    shellText.includes('aria-current') &&
    shellText.includes('id="main-content"'),
);

// 9. Canonical studio registry reused (no duplicated studio catalog)
const studiosText = fs.readFileSync(path.join(APP_ROOT, 'src/app/studios/page.tsx'), 'utf8');
check(
  'Studios page uses canonical ALL_STUDIOS & STUDIO_PILLARS from @aeo-nexus/ui',
  studiosText.includes('ALL_STUDIOS') && studiosText.includes('STUDIO_PILLARS'),
);

// 10. Login page uses honest frontend-only validation without auth tokens
const loginText = fs.readFileSync(path.join(APP_ROOT, 'src/app/login/page.tsx'), 'utf8');
check(
  'Agency login page is frontend-only with honest disclosure and zero auth token writes',
  loginText.includes('Frontend-Only Auth Preview') &&
    !loginText.includes('localhost:4000') &&
    !loginText.includes('sessionStorage'),
);

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);

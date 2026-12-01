import * as fs from 'node:fs';
import * as path from 'node:path';

const APP_ROOT = path.resolve(__dirname, '..');

const STAGE_F3_FILES = [
  'src/app/globals.css',
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/app/not-found.tsx',
  'src/app/error.tsx',
  'src/fixtures/customer-fixtures.ts',
  'src/context/customer-preview-context.tsx',
  'src/components/layout/customer-shell.tsx',
  'src/components/common/preview-state-bar.tsx',
  'src/components/auth/auth-preview-shell.tsx',
  'src/components/common/deferred-legacy-module-view.tsx',
  'src/components/onboarding/onboarding-nav.tsx',
  'src/components/workflows/workflow-editor-client.tsx',
  'src/app/apps/page.tsx',
  'src/app/apps/[slug]/page.tsx',
  'src/app/agent/layout.tsx',
  'src/app/discover/layout.tsx',
  'src/app/plan/layout.tsx',
  'src/app/build/layout.tsx',
  'src/app/dashboard/page.tsx',
  'src/app/studios/page.tsx',
  'src/app/studios/[slug]/page.tsx',
  'src/app/projects/page.tsx',
  'src/app/projects/new/page.tsx',
  'src/app/projects/[projectId]/page.tsx',
  'src/app/projects/[projectId]/tasks/page.tsx',
  'src/app/projects/[projectId]/settings/page.tsx',
  'src/app/assets/page.tsx',
  'src/app/assets/[assetId]/page.tsx',
  'src/app/assets/files/page.tsx',
  'src/app/assets/folders/page.tsx',
  'src/app/assets/knowledge/page.tsx',
  'src/app/assets/knowledge/new/page.tsx',
  'src/app/assets/knowledge/[documentId]/page.tsx',
  'src/app/knowledge/page.tsx',
  'src/app/knowledge/new/page.tsx',
  'src/app/knowledge/[documentId]/page.tsx',
  'src/app/workflows/page.tsx',
  'src/app/workflows/new/page.tsx',
  'src/app/workflows/[workflowId]/page.tsx',
  'src/app/automate/page.tsx',
  'src/app/notifications/page.tsx',
  'src/app/billing/page.tsx',
  'src/app/profile/page.tsx',
  'src/app/settings/page.tsx',
  'src/app/team/page.tsx',
  'src/app/login/page.tsx',
  'src/app/register/page.tsx',
  'src/app/forgot-password/page.tsx',
  'src/app/reset-password/page.tsx',
  'src/app/verify-email/page.tsx',
  'src/app/workspaces/page.tsx',
  'src/app/onboarding/page.tsx',
  'src/app/onboarding/business/page.tsx',
  'src/app/onboarding/goals/page.tsx',
  'src/app/onboarding/brand/page.tsx',
  'src/app/onboarding/complete/page.tsx',
];

let passed = 0;
let failed = 0;

function check(label: string, condition: boolean, detail?: string) {
  if (condition) {
    passed += 1;
    console.log(`PASS: ${label}`);
  } else {
    failed += 1;
    console.error(`FAIL: ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

// 1. All Stage F3 files exist
const missingFiles = STAGE_F3_FILES.filter((rel) => !fs.existsSync(path.join(APP_ROOT, rel)));
check(
  `All ${STAGE_F3_FILES.length} Stage F3 files exist`,
  missingFiles.length === 0,
  missingFiles.join(', '),
);

const fileContents = STAGE_F3_FILES.map((rel) => ({
  rel,
  text: fs.existsSync(path.join(APP_ROOT, rel))
    ? fs.readFileSync(path.join(APP_ROOT, rel), 'utf8')
    : '',
}));

// 2. Zero legacy palette hexes or generic AI gradients
const forbiddenStyleRegex = /(#3563F6|#6554E8|#667eea|#764ba2|bg-gradient-to-)/i;
const styleHits = fileContents.filter((f) => forbiddenStyleRegex.test(f.text)).map((f) => f.rel);
check('Zero legacy purple/blue hexes or bg-gradient-to-* in Stage F3 files', styleHits.length === 0, styleHits.join(', '));

// 3. Zero invalid Tailwind v4 utility classes
const invalidTwRegex = /\b(shadow-xs|backdrop-blur-xs|animate-in|focus:outline-hidden|h-9\.5)\b/;
const twHits = fileContents.filter((f) => invalidTwRegex.test(f.text)).map((f) => f.rel);
check('Zero invalid Tailwind v4 utility classes in Stage F3 files', twHits.length === 0, twHits.join(', '));

// 4. Zero nested <Button> inside <Link> or <a>
const nestedLinkBtnRegex = /<Link\b[^>]*>(?:(?!<\/Link>)[\s\S])*?<Button\b/;
const nestedAnchorBtnRegex = /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<Button\b/;
const nestedHits = fileContents
  .filter((f) => nestedLinkBtnRegex.test(f.text) || nestedAnchorBtnRegex.test(f.text))
  .map((f) => f.rel);
check('Zero <Button> nested inside <Link> or <a> in Stage F3 files', nestedHits.length === 0, nestedHits.join(', '));

// 5. Zero direct backend fetch / API client / fake auth storage writes in Stage F3 files
const apiOrStorageRegex = /\b(fetch\s*\(|getApiClient\s*\(|localStorage\.setItem|sessionStorage\.setItem|@stripe\/)/;
const apiHits = fileContents.filter((f) => apiOrStorageRegex.test(f.text)).map((f) => f.rel);
check('Zero fetch(), getApiClient(), Stripe SDK, or auth token storage writes in Stage F3 files', apiHits.length === 0, apiHits.join(', '));

// 6. Zero invented dollar pricing in billing page
const billingText = fs.readFileSync(path.join(APP_ROOT, 'src/app/billing/page.tsx'), 'utf8');
const hasDollarPrice = /\$\s*\d/.test(billingText);
check('Zero invented dollar pricing in billing page', !hasDollarPrice);
check('Billing page contains honest illustrative preview banner', billingText.includes('Illustrative Preview'));

// 7. Layout includes ThemeProvider, ThemeScript, ToastProvider, CustomerPreviewProvider, SkipToContentLink
const layoutText = fs.readFileSync(path.join(APP_ROOT, 'src/app/layout.tsx'), 'utf8');
check(
  'Root layout wires ThemeProvider, ThemeScript, ToastProvider, CustomerPreviewProvider, SkipToContentLink',
  layoutText.includes('ThemeProvider') &&
    layoutText.includes('ThemeScript') &&
    layoutText.includes('ToastProvider') &&
    layoutText.includes('CustomerPreviewProvider') &&
    layoutText.includes('SkipToContentLink'),
);

// 8. CustomerShell wires CommandPalette, ThemeToggle, workspace switcher, and main-content
const shellText = fs.readFileSync(
  path.join(APP_ROOT, 'src/components/layout/customer-shell.tsx'),
  'utf8',
);
check(
  'CustomerShell wires CommandPalette, ThemeToggle, workspace switcher, and main-content landmark',
  shellText.includes('CommandPalette') &&
    shellText.includes('ThemeToggle') &&
    shellText.includes('switchWorkspace') &&
    shellText.includes('main-content'),
);

// 9. Workflows editor includes Node Palette, Canvas, Config Panel, and Sample Execution disclosure
const wfEditorText = fs.readFileSync(
  path.join(APP_ROOT, 'src/components/workflows/workflow-editor-client.tsx'),
  'utf8',
);
check(
  'Workflow editor includes Node Palette, Visual Canvas, Config Panel, and honest Sample Execution disclosure',
  wfEditorText.includes('Node Palette') &&
    wfEditorText.includes('Visual Workflow Canvas') &&
    wfEditorText.includes('Node Configuration Panel') &&
    wfEditorText.includes('Sample Execution Data — Not Live Backend Runs'),
);

// 10. Studios page imports canonical ALL_STUDIOS (28 studios) from @aeo-nexus/ui
const studiosText = fs.readFileSync(path.join(APP_ROOT, 'src/app/studios/page.tsx'), 'utf8');
check(
  'Studios page uses canonical ALL_STUDIOS registry from @aeo-nexus/ui',
  studiosText.includes('ALL_STUDIOS') && studiosText.includes('@aeo-nexus/ui'),
);

// 11. Legacy /apps/* uses canonical registry redirects + notFound without fetch
const appsIndexText = fs.readFileSync(path.join(APP_ROOT, 'src/app/apps/page.tsx'), 'utf8');
const appsSlugText = fs.readFileSync(path.join(APP_ROOT, 'src/app/apps/[slug]/page.tsx'), 'utf8');
check(
  'Legacy /apps and /apps/[slug] redirect via canonical @aeo-nexus/ui registry and notFound() with zero fetch()',
  appsIndexText.includes("redirect(") &&
    appsIndexText.includes('STUDIO_PILLARS') &&
    appsSlugText.includes('getStudioBySlug') &&
    appsSlugText.includes('notFound()') &&
    !appsIndexText.includes('fetch(') &&
    !appsSlugText.includes('fetch('),
);

// 12. Legacy /agent, /discover, /plan, /build layouts isolate child pages via DeferredLegacyModuleView
const legacyLayoutsOk = ['agent', 'discover', 'plan', 'build'].every((fam) => {
  const txt = fs.readFileSync(path.join(APP_ROOT, `src/app/${fam}/layout.tsx`), 'utf8');
  return (
    txt.includes(`family="${fam}"`) &&
    txt.includes('DeferredLegacyModuleView') &&
    !txt.includes('{props.children}') &&
    !txt.includes('{children}')
  );
});
check(
  'Legacy /agent, /discover, /plan, /build layouts block child execution and render DeferredLegacyModuleView',
  legacyLayoutsOk,
);

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}

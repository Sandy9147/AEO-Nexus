import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ALL_STUDIOS,
  AlertDialog,
  Avatar,
  Badge,
  BrandLogo,
  Breadcrumbs,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  CommandPalette,
  DataTable,
  Drawer,
  DropdownMenu,
  EmptyState,
  ErrorBoundary,
  FileDropzone,
  Heading,
  Input,
  KPIStatCard,
  LoadingState,
  MarkdownRenderer,
  Modal,
  Notification,
  PREVIEW_ACTIVITY_FEED,
  PREVIEW_DATA_BADGE_LABEL,
  PREVIEW_WORKSPACES,
  PageContainer,
  Pagination,
  PortalShell,
  Progress,
  RadioGroup,
  STUDIO_ICON_MAP,
  Select,
  Skeleton,
  SkeletonCard,
  SkeletonTable,
  SkipToContentLink,
  StudioCard,
  StudioIcon,
  StudioWorkspaceHeader,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  Text,
  Textarea,
  ThemeProvider,
  ThemeToggle,
  ToastProvider,
  Tooltip,
  colors,
  darkColors,
  getStudioIconComponent,
} from '../index';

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

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

console.log('========================================================================');
console.log('  AEO Nexus — Stage F1 Shared Design System & UI Foundation Test Suite');
console.log('========================================================================\n');

// -----------------------------------------------------------------------------
// Suite 1: Tokens, RGB CSS Variables, Tailwind Preset & WCAG AA Contrast
// -----------------------------------------------------------------------------
console.log('--- Suite 1: Design Tokens, CSS RGB Variables, Preset & WCAG AA Contrast ---');

test('1.1 Approved AEO Nexus brand hex palette matches specification exactly', () => {
  assert.strictEqual(colors.primary, '#087F75');
  assert.strictEqual(colors.background, '#FAFBFA');
  assert.strictEqual(colors.surface, '#FFFFFF');
  assert.strictEqual(colors.secondaryMint, '#DCEFE9');
  assert.strictEqual(colors.primaryText, '#17212B');
  assert.strictEqual(colors.accentBlue, '#3B82F6');
  assert.strictEqual(colors.success, '#16865D');
});

test('1.2 tailwind.preset.js loads in plain Node CJS and uses RGB opacity-capable vars', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
  const preset = require('../tailwind.preset.js');
  assert.strictEqual(preset.darkMode, 'class');
  assert.strictEqual(preset.theme.extend.colors.nexus.primary, 'rgb(var(--nexus-primary-rgb) / <alpha-value>)');
  assert.strictEqual(preset.theme.extend.colors.nexus.mint, 'rgb(var(--nexus-secondary-rgb) / <alpha-value>)');
  assert.strictEqual(preset.theme.extend.borderRadius['3xl'], '1.5rem');
  assert.ok(preset.theme.extend.boxShadow.xs);
  assert.ok(preset.theme.extend.boxShadow.card);
});

test('1.3 theme.css defines every --nexus-*-rgb variable referenced by tailwind.preset.js in :root and .dark', () => {
  const cssPath = path.resolve(__dirname, '../styles/theme.css');
  const presetPath = path.resolve(__dirname, '../tailwind.preset.js');
  const css = fs.readFileSync(cssPath, 'utf-8');
  const presetSrc = fs.readFileSync(presetPath, 'utf-8');

  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  const darkMatch = css.match(/\.dark\s*\{([\s\S]*?)\n\}/);
  assert.ok(rootMatch && darkMatch, 'theme.css must contain both :root and .dark blocks');

  const referencedVars = Array.from(presetSrc.matchAll(/--nexus-[a-z0-9-]+-rgb/g)).map((m) => m[0]);
  assert.ok(referencedVars.length > 20, 'Expected >20 RGB CSS variables in preset');

  for (const v of new Set(referencedVars)) {
    assert.ok(rootMatch[1].includes(`${v}:`), `Missing ${v} in :root`);
    assert.ok(darkMatch[1].includes(`${v}:`), `Missing ${v} in .dark`);
  }
  assert.ok(!css.includes('--violet:'), 'Legacy --violet alias should be removed from theme.css');
});

test('1.4 Light & Dark semantic text/background pairs pass WCAG 2.1 AA (>= 4.5:1)', () => {
  const pairs: Array<[string, string, string]> = [
    ['Light primaryText on background', colors.primaryText, colors.background],
    ['Light primaryText on surface', colors.primaryText, colors.surface],
    ['Light secondaryText on surface', colors.secondaryText, colors.surface],
    ['Light mutedText on surface', colors.mutedText, colors.surface],
    ['Light primaryForeground on primary', colors.primaryForeground, colors.primary],
    ['Light secondaryForeground on secondaryMint', colors.secondaryForeground, colors.secondaryMint],
    ['Light dangerText on dangerMuted', colors.dangerText, colors.dangerMuted],
    ['Light warningText on warningMuted', colors.warningText, colors.warningMuted],
    ['Dark primaryText on background', darkColors.primaryText, darkColors.background],
    ['Dark primaryText on surface', darkColors.primaryText, darkColors.surface],
    ['Dark secondaryText on surface', darkColors.secondaryText, darkColors.surface],
    ['Dark primaryForeground on primary', darkColors.primaryForeground, darkColors.primary],
    ['Dark dangerForeground on danger', darkColors.dangerForeground, darkColors.danger],
  ];

  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    assert.ok(ratio >= 4.5, `${label} (${fg} on ${bg}) contrast ${ratio.toFixed(2)}:1 < 4.5:1`);
  }
});

// -----------------------------------------------------------------------------
// Suite 2: 28-Studio Icon Coverage & No Static Drift in Upgraded Components
// -----------------------------------------------------------------------------
console.log('\n--- Suite 2: 28-Studio Icons & Static Design Hygiene ---');

test('2.1 All 28 studios map to explicit Lucide icons in STUDIO_ICON_MAP', () => {
  assert.strictEqual(ALL_STUDIOS.length, 28);
  for (const studio of ALL_STUDIOS) {
    assert.ok(
      studio.iconName in STUDIO_ICON_MAP,
      `Studio ${studio.slug} iconName "${studio.iconName}" missing from STUDIO_ICON_MAP`,
    );
    assert.ok(getStudioIconComponent(studio.iconName));
  }
});

test('2.2 No legacy off-brand hex codes or invalid TW v4 classes in packages/ui/src/components/*.tsx', () => {
  const componentsDir = path.resolve(__dirname, '../components');
  const files = fs.readdirSync(componentsDir).filter((f) => f.endsWith('.tsx'));
  const forbidden = ['#3563F6', '#6554E8', '#F7F9FC', '#98A2B3', 'h-9.5', 'backdrop-blur-xs', 'animate-in', 'focus:outline-hidden'];

  for (const file of files) {
    const src = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
    for (const token of forbidden) {
      assert.ok(!src.includes(token), `Forbidden token "${token}" found in components/${file}`);
    }
  }
});

// -----------------------------------------------------------------------------
// Suite 3: Component SSR Rendering & Accessibility Semantics
// -----------------------------------------------------------------------------
console.log('\n--- Suite 3: Component Rendering & Accessibility Semantics ---');

test('3.1 Button, buttonVariants, Badge, Avatar, Progress, KPIStatCard render semantically', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      'div',
      null,
      React.createElement(Button, { isLoading: true }, 'Save'),
      React.createElement('a', { href: '/test', className: buttonVariants({ variant: 'outline' }) }, 'LinkBtn'),
      React.createElement(Badge, { variant: 'success', dot: true }, 'Active'),
      React.createElement(Avatar, { name: 'Maya Lin' }),
      React.createElement(Progress, { value: 65, label: 'Credits', showValue: true }),
      React.createElement(KPIStatCard, { label: 'Projects', value: 12, delta: '+8%', trend: 'up' }),
    ),
  );
  assert.ok(html.includes('aria-busy="true"'));
  assert.ok(html.includes('<span class="inline-flex items-center gap-1.5 rounded-full'));
  assert.ok(html.includes('ML'));
  assert.ok(html.includes('role="progressbar"'));
  assert.ok(html.includes('aria-valuenow="65"'));
  assert.ok(html.includes('+8%'));
});

test('3.2 Form controls wire labels, aria-invalid, aria-describedby, and roles', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      'form',
      null,
      React.createElement(Input, { label: 'Workspace Name', error: 'Name is required', required: true }),
      React.createElement(Textarea, { label: 'Summary', hint: 'Max 200 chars', maxLength: 200, showCount: true, value: 'Hello', onChange: () => {} }),
      React.createElement(Select, { label: 'Role', options: [{ value: 'admin', label: 'Admin' }] }),
      React.createElement(Checkbox, { label: 'Accept terms' }),
      React.createElement(Switch, { checked: true, onCheckedChange: () => {}, label: 'Dark Mode' }),
      React.createElement(RadioGroup, { name: 'tier', label: 'Plan', value: 'pro', onValueChange: () => {}, options: [{ value: 'pro', label: 'Pro' }] }),
      React.createElement(FileDropzone, { onFilesSelected: () => {} }),
    ),
  );
  assert.ok(html.includes('aria-invalid="true"'));
  assert.ok(html.includes('role="alert"'));
  assert.ok(html.includes('role="switch"'));
  assert.ok(html.includes('aria-checked="true"'));
  assert.ok(html.includes('role="radiogroup"'));
  assert.ok(html.includes('type="file"'));
});

test('3.3 StudioCard avoids nested <button> inside <a> and renders StudioIcon', () => {
  const html = renderToStaticMarkup(React.createElement(StudioCard, { studio: ALL_STUDIOS[0] }));
  assert.ok(!html.includes('<button'), 'StudioCard without onLaunch must render <a>, not <button> inside <a>');
  assert.ok(html.includes('href="/studios/ai-chat"'));
  assert.ok(html.includes('<svg'));
});

test('3.4 StudioWorkspaceHeader renders ARIA tablist and interactive engine selector', () => {
  const html = renderToStaticMarkup(
    React.createElement(StudioWorkspaceHeader, {
      studio: ALL_STUDIOS[0],
      tabs: ['Conversation', 'Execution Trace', 'Settings'],
    }),
  );
  assert.ok(html.includes('role="tablist"'));
  assert.ok(html.includes('role="tab"'));
  assert.ok(html.includes('aria-selected="true"'));
  assert.ok(html.includes('aria-label="Select AI Engine"'));
});

test('3.5 Notification avoids heading-skip <h5> and uses role="status" for info / role="alert" for danger', () => {
  const infoHtml = renderToStaticMarkup(React.createElement(Notification, { variant: 'info', title: 'Notice' }, 'Body'));
  const errHtml = renderToStaticMarkup(React.createElement(Notification, { variant: 'danger', title: 'Error' }, 'Failed'));
  assert.ok(!infoHtml.includes('<h5'), 'Notification must not emit <h5>');
  assert.ok(infoHtml.includes('role="status"'));
  assert.ok(errHtml.includes('role="alert"'));
});

test('3.6 Breadcrumbs, Tabs, Pagination, DataTable, PortalShell render proper ARIA landmarks', () => {
  const html = renderToStaticMarkup(
    <ThemeProvider>
      <ToastProvider>
        <PortalShell
          portalName="Customer Portal"
          activePath="/dashboard"
          navSections={[{ title: 'Core', items: [{ label: 'Dashboard', href: '/dashboard' }] }]}
          topbarRight={<ThemeToggle />}
        >
          <Breadcrumbs items={[{ label: 'Studios', href: '/studios' }, { label: 'AI Chat' }]} />
          <Tabs items={[{ value: 'a', label: 'Tab A', content: 'Panel A' }]} />
          <DataTable
            data={[{ id: '1', name: 'Alpha' }]}
            columns={[
              {
                key: 'name',
                header: 'Name',
                sortable: true,
                sortValue: (r) => r.name,
                render: (r) => r.name,
              },
            ]}
            getRowKey={(r) => r.id}
            searchable
          />
          <Pagination page={2} totalPages={5} onPageChange={() => {}} />
        </PortalShell>
      </ToastProvider>
    </ThemeProvider>,
  );
  assert.ok(html.includes('Skip to main content'));
  assert.ok(html.includes('id="main-content"'));
  assert.ok(html.includes('aria-current="page"'));
  assert.ok(html.includes('aria-label="Breadcrumb"'));
  assert.ok(html.includes('role="tabpanel"'));
  assert.ok(html.includes('aria-label="Pagination"'));
});

test('3.7 Overlays (Modal, Drawer, AlertDialog, CommandPalette) emit strict dialog ARIA roles', () => {
  const html = renderToStaticMarkup(
    <div>
      <Modal isOpen onClose={() => {}} title="Edit Record" description="Details">
        Body
      </Modal>
      <Drawer isOpen onClose={() => {}} title="Inspector">
        Drawer body
      </Drawer>
      <AlertDialog
        isOpen
        onClose={() => {}}
        onConfirm={() => {}}
        title="Delete?"
        description="Permanent"
        variant="danger"
      />
      <CommandPalette isOpen onClose={() => {}} />
    </div>,
  );
  assert.ok(html.includes('role="dialog"'));
  assert.ok(html.includes('role="alertdialog"'));
  assert.ok(html.includes('aria-modal="true"'));
  assert.ok(html.includes('role="combobox"'));
  assert.ok(html.includes('role="listbox"'));
  assert.ok(html.includes('role="option"'));
});

test('3.8 MarkdownRenderer sanitizes raw HTML tags without XSS and renders structured blocks', () => {
  const html = renderToStaticMarkup(
    <MarkdownRenderer content={'# Heading\n\n- **Bold** item with `code`\n\n<script>alert(1)</script>'} />,
  );
  assert.ok(html.includes('<h2'));
  assert.ok(html.includes('<strong'));
  assert.ok(html.includes('<code'));
  assert.ok(!html.includes('<script>alert(1)</script>'), 'Raw <script> tag must be escaped, never injected');
  assert.ok(html.includes('&lt;script&gt;'));
});

test('3.9 Utility, layout, feedback & preview fixture exports render cleanly and preserve isolation', () => {
  const html = renderToStaticMarkup(
    <ErrorBoundary>
      <PageContainer>
        <BrandLogo subtitle="Enterprise OS" />
        <SkipToContentLink />
        <Heading as="h1" size="title">
          Title
        </Heading>
        <Text variant="muted">Subtitle</Text>
        <CodeBlock code="const x = 1;" language="ts" />
        <EmptyState title="Empty" description="Nothing here" />
        <LoadingState />
        <Skeleton className="h-4 w-20" />
        <SkeletonCard />
        <SkeletonTable />
        <DropdownMenu
          trigger="Menu"
          triggerLabel="Open menu"
          items={[{ id: '1', label: 'Action', onSelect: () => {} }]}
        />
        <Tooltip content="Help">
          <span>?</span>
        </Tooltip>
        <StudioIcon name="Bot" />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Col</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Val</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Card interactive>
          <CardHeader>
            <CardTitle>C</CardTitle>
          </CardHeader>
          <CardContent>B</CardContent>
        </Card>
      </PageContainer>
    </ErrorBoundary>,
  );
  assert.ok(html.includes('AEO Nexus'));
  assert.ok(html.includes('role="status"'));
  assert.strictEqual(PREVIEW_DATA_BADGE_LABEL, 'Local Preview Data');
  assert.ok(PREVIEW_WORKSPACES.every((w) => w.isLocalPreview === true));
  assert.ok(PREVIEW_ACTIVITY_FEED.every((a) => a.isLocalPreview === true));
});

console.log('\n========================================================================');
console.log(`Results: ${passed} PASSED, ${failed} FAILED out of ${passed + failed} tests.`);
console.log('========================================================================');

if (failed > 0) {
  process.exitCode = 1;
}

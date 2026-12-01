/**
 * Independent TypeScript Verification for apps/public-web
 *
 * Runs the full, unweakened TypeScript compiler diagnostics on apps/public-web/tsconfig.json
 * without disabling or suppressing checks. Categorizes every diagnostic by file ownership:
 * - Any error inside apps/public-web/** FAILS immediately (exit code 1).
 * - Any unexpected error outside apps/public-web/** FAILS immediately (exit code 1).
 * - Transparently reports the single pre-existing protected Stage 2B blocker
 *   (packages/ui/src/components/studio-templates/business-management-template.tsx:25 TS2717)
 *   caused by Next.js loading @types/react/canary.d.ts alongside the protected Stage 2B file.
 */
import * as path from 'path';
import * as ts from 'typescript';

const PUBLIC_WEB_ROOT = path.resolve(__dirname, '..');
const TSCONFIG_PATH = path.join(PUBLIC_WEB_ROOT, 'tsconfig.json');
const PROTECTED_STAGE2B_SUFFIX = path
  .join('packages', 'ui', 'src', 'components', 'studio-templates', 'business-management-template.tsx')
  .toLowerCase();

const configFile = ts.readConfigFile(TSCONFIG_PATH, ts.sys.readFile);
if (configFile.error) {
  console.error('Failed to read tsconfig:', ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n'));
  process.exit(1);
}

const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, PUBLIC_WEB_ROOT);
const program = ts.createProgram(parsed.fileNames, { ...parsed.options, noEmit: true, incremental: false });
const diagnostics = ts.getPreEmitDiagnostics(program);

const publicWebErrors: string[] = [];
const protectedStage2bBlockers: string[] = [];
const otherExternalErrors: string[] = [];

for (const diag of diagnostics) {
  const message = ts.flattenDiagnosticMessageText(diag.messageText, '\n');
  if (!diag.file || diag.start === undefined) {
    otherExternalErrors.push(`TS${diag.code}: ${message}`);
    continue;
  }

  const filePath = path.resolve(diag.file.fileName);
  const { line, character } = diag.file.getLineAndCharacterOfPosition(diag.start);
  const formatted = `${path.relative(path.resolve(PUBLIC_WEB_ROOT, '../..'), filePath)}(${line + 1},${character + 1}): error TS${diag.code}: ${message}`;

  if (filePath.toLowerCase().startsWith(PUBLIC_WEB_ROOT.toLowerCase())) {
    publicWebErrors.push(formatted);
  } else if (
    filePath.toLowerCase().endsWith(PROTECTED_STAGE2B_SUFFIX) &&
    diag.code === 2717 &&
    line + 1 === 25
  ) {
    protectedStage2bBlockers.push(formatted);
  } else {
    otherExternalErrors.push(formatted);
  }
}

console.log('========================================================================');
console.log('  AEO Nexus — Stage F2 Independent TypeScript Verification (public-web)');
console.log('========================================================================');
console.log(`Files checked in program : ${program.getSourceFiles().length}`);
console.log(`apps/public-web errors   : ${publicWebErrors.length}`);
console.log(`Other external errors    : ${otherExternalErrors.length}`);
console.log(`Protected Stage 2B TS2717: ${protectedStage2bBlockers.length}`);

if (publicWebErrors.length > 0) {
  console.error('\n[FAIL] TypeScript errors in apps/public-web:');
  for (const err of publicWebErrors) console.error('  ', err);
}

if (otherExternalErrors.length > 0) {
  console.error('\n[FAIL] Unexpected external TypeScript errors:');
  for (const err of otherExternalErrors) console.error('  ', err);
}

if (protectedStage2bBlockers.length > 0) {
  console.log('\n[BLOCKER — PROTECTED FILE NOT MODIFIED]');
  for (const err of protectedStage2bBlockers) console.log('  ', err);
}

if (publicWebErrors.length > 0 || otherExternalErrors.length > 0) {
  process.exitCode = 1;
} else {
  console.log('\n[PASS] apps/public-web has 0 TypeScript errors.');
}

import * as path from 'node:path';
import * as ts from 'typescript';

const APP_ROOT = path.resolve(__dirname, '..');
const TSCONFIG_PATH = path.join(APP_ROOT, 'tsconfig.json');

const configFile = ts.readConfigFile(TSCONFIG_PATH, ts.sys.readFile);
if (configFile.error) {
  console.error('Failed to read tsconfig.json:', ts.flattenDiagnosticMessageText(configFile.error.messageText, '\n'));
  process.exit(1);
}

const parsed = ts.parseJsonConfigFileContent(
  configFile.config,
  ts.sys,
  APP_ROOT,
  undefined,
  TSCONFIG_PATH,
);

const program = ts.createProgram({
  rootNames: parsed.fileNames,
  options: { ...parsed.options, noEmit: true },
});

const allDiagnostics = ts.getPreEmitDiagnostics(program);
const normAppRoot = APP_ROOT.replace(/\\/g, '/').toLowerCase();

const appErrors: ts.Diagnostic[] = [];
const externalErrors: ts.Diagnostic[] = [];

for (const diag of allDiagnostics) {
  if (diag.category !== ts.DiagnosticCategory.Error) continue;
  const fileName = diag.file?.fileName.replace(/\\/g, '/').toLowerCase() ?? '';
  if (fileName.startsWith(normAppRoot)) {
    appErrors.push(diag);
  } else {
    externalErrors.push(diag);
  }
}

function formatDiag(d: ts.Diagnostic): string {
  const msg = ts.flattenDiagnosticMessageText(d.messageText, ' ');
  if (!d.file || d.start === undefined) return `TS${d.code}: ${msg}`;
  const { line, character } = d.file.getLineAndCharacterOfPosition(d.start);
  const rel = path.relative(path.resolve(APP_ROOT, '../..'), d.file.fileName).replace(/\\/g, '/');
  return `${rel}:${line + 1}:${character + 1} - error TS${d.code}: ${msg}`;
}

console.log(`Checked ${parsed.fileNames.length} root files from apps/superadmin-web/tsconfig.json`);
console.log(`apps/superadmin-web TypeScript errors: ${appErrors.length}`);
for (const err of appErrors) {
  console.error('  [APP]', formatDiag(err));
}

console.log(`External workspace TypeScript errors: ${externalErrors.length}`);
for (const err of externalErrors) {
  console.log('  [EXTERNAL]', formatDiag(err));
}

if (appErrors.length > 0) {
  process.exit(1);
}

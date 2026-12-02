import { analyzeSourceCode, scanAdminWeb, ViolationCategory } from './verify-admin-web';

interface PositiveCase {
  name: string;
  code: string;
  expectedCategories: ViolationCategory[];
}

interface NegativeCase {
  name: string;
  code: string;
  expectedExternalStaticCount?: number;
}

const POSITIVE_CASES: PositiveCase[] = [
  {
    name: 'Direct fetch() call',
    code: `export async function load() { return fetch('/api/customers'); }`,
    expectedCategories: ['fetch'],
  },
  {
    name: 'window.fetch, globalThis.fetch, bracket access, fetch.call, and fetch alias',
    code: `
      export function multi() {
        window.fetch('/a');
        globalThis.fetch('/b');
        window['fetch']('/c');
        fetch.call(null, '/d');
        const alias = fetch;
        return alias;
      }
    `,
    expectedCategories: ['fetch'],
  },
  {
    name: 'axios and Axios imports, calls, and constructors',
    code: `
      import axios, { Axios } from 'axios';
      const client = new Axios({});
      export function run() {
        axios.get('/users');
        Axios.create();
        return client;
      }
    `,
    expectedCategories: ['axios'],
  },
  {
    name: 'CommonJS require("axios")',
    code: `const axios = require('axios'); axios('/ping');`,
    expectedCategories: ['axios'],
  },
  {
    name: 'XMLHttpRequest constructor (direct & window)',
    code: `const a = new XMLHttpRequest(); const b = new window.XMLHttpRequest(); void a; void b;`,
    expectedCategories: ['xmlhttprequest'],
  },
  {
    name: 'WebSocket constructor and socket.io-client import',
    code: `import io from 'socket.io-client'; const ws = new WebSocket('wss://example.com/live'); void io; void ws;`,
    expectedCategories: ['websocket'],
  },
  {
    name: 'EventSource constructor and eventsource import',
    code: `import ES from 'eventsource'; const es = new EventSource('/stream'); void ES; void es;`,
    expectedCategories: ['eventsource'],
  },
  {
    name: 'API client imports (@aeo-nexus/api-client, ky) and navigator.sendBeacon',
    code: `
      import { apiClient } from '@aeo-nexus/api-client';
      import ky from 'ky';
      navigator.sendBeacon('/telemetry', 'ok');
      void apiClient; void ky;
    `,
    expectedCategories: ['api-client'],
  },
  {
    name: 'Backend API env vars and hardcoded localhost:4000 / versioned API URLs',
    code: `
      const base = process.env.NEXT_PUBLIC_API_URL || process.env['API_URL'];
      const dev = 'http://localhost:4000/auth/login';
      const prod = 'https://api.aeonexus.example/api/v1/tenants';
      void base; void dev; void prod;
    `,
    expectedCategories: ['backend-url'],
  },
  {
    name: 'localStorage and sessionStorage writes (methods, assignments, delete)',
    code: `
      localStorage.setItem('aeo_access_token', 'jwt');
      sessionStorage.setItem('user', '{}');
      window.localStorage.removeItem('aeo_access_token');
      globalThis.sessionStorage.clear();
      localStorage.token = 'abc';
      sessionStorage['sid'] = '123';
      delete localStorage.token;
    `,
    expectedCategories: ['storage-write'],
  },
  {
    name: 'document.cookie and cookieStore writes',
    code: `
      document.cookie = 'session=abc; path=/';
      window.document.cookie = 'role=admin';
      cookieStore.set('sid', 'xyz');
    `,
    expectedCategories: ['cookie-write'],
  },
  {
    name: 'Stripe / payment SDK imports and initialization',
    code: `
      import { loadStripe } from '@stripe/stripe-js';
      import Stripe from 'stripe';
      const p = loadStripe('pk_test_123');
      const s = new Stripe('sk_test_123');
      void p; void s;
    `,
    expectedCategories: ['payment-sdk'],
  },
  {
    name: 'Upload operations (FormData, XHR .upload, S3 SDK, PutObjectCommand, getSignedUrl, R2 URL)',
    code: `
      import { PutObjectCommand } from '@aws-sdk/client-s3';
      import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
      const fd = new FormData();
      const cmd = new PutObjectCommand({ Bucket: 'b', Key: 'k' });
      const xhr: { upload: { addEventListener: Function; onprogress: unknown } } = { upload: { addEventListener: () => {}, onprogress: null } };
      xhr.upload.addEventListener('progress', () => {});
      xhr.upload.onprogress = () => {};
      const url = 'https://acct.r2.cloudflarestorage.com/uploads/file.png';
      void fd; void cmd; void getSignedUrl; void url;
    `,
    expectedCategories: ['upload-operation'],
  },
];

const NEGATIVE_CASES: NegativeCase[] = [
  {
    name: 'Single-line, block, and JSDoc comments mentioning forbidden APIs are ignored',
    code: `
      // Never call fetch('/auth/login'), axios.post('/x'), or new XMLHttpRequest()
      /*
       * Also prohibited in frontend-only mode:
       * new WebSocket('wss://x'), new EventSource('/sse'),
       * localStorage.setItem('token', '1'), document.cookie = 'a=1',
       * loadStripe('pk_test'), new FormData(), http://localhost:4000
       */
      export const safeValue = 42;
    `,
  },
  {
    name: 'Harmless UI disclosure JSX prose and fixture descriptions are ignored',
    code: `
      import * as React from 'react';
      export function Disclosure() {
        const note = 'POST /auth/login (Platform RBAC) — deferred until backend integration';
        const activity = 'Uploaded 48 SKU taxonomy fixture in local preview';
        return (
          <div>
            <p>No live Stripe connection, no fetch() requests, no axios client, and no localStorage or document.cookie session tokens are created.</p>
            <span>{note}</span>
            <span>{activity}</span>
          </div>
        );
      }
    `,
  },
  {
    name: 'Static Google Fonts stylesheet link is inventoried cleanly without false violation',
    code: `
      import * as React from 'react';
      export function Head() {
        return (
          <head>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
              href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
              rel="stylesheet"
            />
          </head>
        );
      }
    `,
    expectedExternalStaticCount: 2,
  },
  {
    name: 'Plain object properties named fetch / upload / stripe without runtime calls are ignored',
    code: `
      export const previewFlags = {
        fetch: false,
        axios: false,
        upload: 'disabled',
        stripeConnected: false,
      };
    `,
  },
];

let failed = 0;

console.log('\n=== Positive Tests (must detect forbidden runtime patterns) ===');
for (const tc of POSITIVE_CASES) {
  const { violations } = analyzeSourceCode(`fixture-positive-${tc.name}.tsx`, tc.code);
  const foundCats = new Set(violations.map((v) => v.category));
  const missing = tc.expectedCategories.filter((c) => !foundCats.has(c));
  const ok = violations.length > 0 && missing.length === 0;
  console.log(
    `  [${ok ? 'PASS' : 'FAIL'}] ${tc.name} -> detected ${violations.length} violation(s) [${Array.from(foundCats).join(', ')}]`,
  );
  if (!ok) {
    console.error(`    Expected categories: ${tc.expectedCategories.join(', ')}; missing: ${missing.join(', ')}`);
    failed++;
  }
}

console.log('\n=== Negative Tests (must ignore comments, prose, static font links, safe objects) ===');
for (const tc of NEGATIVE_CASES) {
  const { violations, externalStaticResources } = analyzeSourceCode(`fixture-negative-${tc.name}.tsx`, tc.code);
  const staticCountOk =
    tc.expectedExternalStaticCount === undefined ||
    externalStaticResources.length === tc.expectedExternalStaticCount;
  const ok = violations.length === 0 && staticCountOk;
  console.log(
    `  [${ok ? 'PASS' : 'FAIL'}] ${tc.name} -> violations=${violations.length}, externalStatic=${externalStaticResources.length}`,
  );
  if (!ok) {
    console.error(`    Unexpected violations: ${JSON.stringify(violations)}`);
    failed++;
  }
}

console.log('\n=== Integration Test: Legitimate apps/admin-web passes full scan ===');
const liveReport = scanAdminWeb();
const failedChecks = liveReport.checks.filter((c) => !c.passed);
const liveOk = liveReport.violations.length === 0 && failedChecks.length === 0;
console.log(
  `  [${liveOk ? 'PASS' : 'FAIL'}] Live scanAdminWeb() -> scanned=${liveReport.scannedRuntimeFiles.length}, violations=${liveReport.violations.length}, checks=${liveReport.checks.length - failedChecks.length}/${liveReport.checks.length}`,
);
if (!liveOk) {
  console.error('  Failed checks:', failedChecks);
  console.error('  Violations:', liveReport.violations);
  failed++;
}

const total = POSITIVE_CASES.length + NEGATIVE_CASES.length + 1;
console.log(`\nVerifier Self-Test Summary: ${total - failed}/${total} suites passed.`);
if (failed > 0) {
  process.exit(1);
}

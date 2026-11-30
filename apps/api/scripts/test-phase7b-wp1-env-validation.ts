/**
 * AEO Nexus — Phase 7B Sprint 1 — WP-7B.1-01 Security Remediation
 * Comprehensive Environment Validation & Production Security Test Suite
 */

import {
  ApiConfigSchema,
  WorkerConfigSchema,
  validateConfig,
  isPlaceholderValue,
  isValid32ByteKey,
  parseAndValidateKeyMap,
  validateDatabaseUrl,
} from '@aeo-nexus/config';
import * as crypto from 'crypto';
import * as path from 'path';
import { spawnSync } from 'child_process';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`  ✓ PASS: ${testName}`);
    passCount++;
  } else {
    console.error(`  ✗ FAIL: ${testName}`);
    failCount++;
  }
}

function expectThrow(
  fn: () => void,
  testName: string,
  options?: {
    expectedSnippet?: string;
    mustNotContain?: string[];
  },
) {
  try {
    fn();
    console.error(`  ✗ FAIL: ${testName} (did not throw as expected)`);
    failCount++;
  } catch (err: unknown) {
    const msg = (err as Error)?.message || String(err);
    let passes = true;

    if (options?.expectedSnippet && !msg.includes(options.expectedSnippet)) {
      console.error(
        `  ✗ FAIL: ${testName} (threw error without expected snippet "${options.expectedSnippet}": "${msg}")`,
      );
      passes = false;
    }

    if (options?.mustNotContain) {
      for (const forbidden of options.mustNotContain) {
        if (msg.includes(forbidden)) {
          console.error(
            `  ✗ FAIL: ${testName} (CRITICAL SECURITY FAILURE: Error message leaked secret value "${forbidden}")`,
          );
          passes = false;
        }
      }
    }

    if (passes) {
      console.log(`  ✓ PASS: ${testName}`);
      passCount++;
    } else {
      failCount++;
    }
  }
}

console.log('========================================================================');
console.log('  AEO Nexus — Phase 7B WP-7B.1-01 Remediated Security Verification Suite');
console.log('========================================================================\n');

// Cryptographically secure test fixtures
const validProdHexKey = crypto.randomBytes(32).toString('hex'); // exactly 64 hex chars
const validProdBase64Key = crypto.randomBytes(32).toString('base64'); // exactly 44 chars ending with '='
const validProdPepper = crypto.randomBytes(32).toString('hex'); // 64 hex chars
const validProdJwtSecret = 'c7a4b8f1e2d3c4b5a6f7e8d9c0b1a2f3e4d5c6b7a8f9e0d1c2b3a4f5e6d7c8b9';

const baseValidProdEnv: Record<string, string> = {
  NODE_ENV: 'production',
  DATABASE_URL: 'postgresql://neondb_owner:prod_db_secret_pass_1234@ep-prod-db-12345.us-east-2.aws.neon.tech/neondb?sslmode=require',
  DIRECT_URL: 'postgresql://neondb_owner:prod_db_secret_pass_1234@ep-prod-db-12345.us-east-2.aws.neon.tech/neondb?sslmode=require',
  REDIS_URL: 'rediss://default:super_secure_redis_pass_9876@prod-redis.aeonexus.internal:6379',
  JWT_SECRET: validProdJwtSecret,
  MFA_ENCRYPTION_KEY: validProdHexKey,
  MFA_KEY_VERSION: 'v1',
  MFA_RECOVERY_PEPPER: validProdPepper,
  STORAGE_DRIVER: 'r2',
  R2_BUCKET: 'aeo-nexus-prod-assets',
  R2_ACCESS_KEY_ID: 'prod_r2_access_key_123',
  R2_SECRET_ACCESS_KEY: 'prod_r2_secret_key_987654321',
  R2_ENDPOINT: 'https://cf-account-id.r2.cloudflarestorage.com',
  CORS_ORIGINS: 'https://app.aeonexus.com,https://agency.aeonexus.com',
};

// ============================================================================
// SUITE 1: Database & Direct URL SSL Enforcement
// ============================================================================
console.log('--- Suite 1: Database & Direct URL SSL Enforcement ---');

// 1.1 DATABASE_URL missing SSL in production
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb',
    }),
  '1.1 Rejects DATABASE_URL without SSL parameter in production',
  { expectedSnippet: 'must enforce SSL' },
);

// 1.2 DATABASE_URL with sslmode=disable
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?sslmode=disable',
    }),
  '1.2 Rejects DATABASE_URL with sslmode=disable',
  { expectedSnippet: 'insecure sslmode="disable"' },
);

// 1.3 DATABASE_URL with sslmode=prefer
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?sslmode=prefer',
    }),
  '1.3 Rejects DATABASE_URL with sslmode=prefer',
  { expectedSnippet: 'insecure sslmode="prefer"' },
);

// 1.4 DATABASE_URL with ssl=false
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?ssl=false',
    }),
  '1.4 Rejects DATABASE_URL with ssl=false',
  { expectedSnippet: 'insecure ssl="false"' },
);

// 1.5 DIRECT_URL without SSL in production
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DIRECT_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb',
    }),
  '1.5 Rejects DIRECT_URL without SSL parameter in production',
  { expectedSnippet: 'DIRECT_URL must enforce SSL' },
);

// 1.6 Conflicting parameter pollution: sslmode=require & sslmode=disable
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?sslmode=require&sslmode=disable',
    }),
  '1.6 Rejects parameter pollution with duplicate conflicting sslmode',
  { expectedSnippet: 'insecure sslmode="disable"' },
);

// 1.7 Accepts secure SSL modes: sslmode=verify-full
{
  const res = validateConfig(ApiConfigSchema, {
    ...baseValidProdEnv,
    DATABASE_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?sslmode=verify-full',
    DIRECT_URL: 'postgresql://user:pass@ep-prod.aws.neon.tech:5432/neondb?sslmode=verify-full',
  });
  assert(Boolean(res), '1.7 Accepts secure sslmode=verify-full');
}

// 1.8 Staging database SSL enforcement (parity with production)
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      NODE_ENV: 'staging',
      DATABASE_URL: 'postgresql://user:pass@ep-staging.aws.neon.tech:5432/neondb?sslmode=prefer',
    }),
  '1.8 Enforces SSL in staging (rejects sslmode=prefer)',
  { expectedSnippet: 'insecure sslmode="prefer"' },
);

// ============================================================================
// SUITE 2: Storage Driver & HTTPS Endpoint Policy
// ============================================================================
console.log('\n--- Suite 2: Storage Driver & HTTPS Endpoint Policy ---');

// 2.1 Rejects STORAGE_DRIVER="local" in production
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      STORAGE_DRIVER: 'local',
    }),
  '2.1 Rejects STORAGE_DRIVER="local" in production',
  { expectedSnippet: 'Local filesystem storage (STORAGE_DRIVER="local") is not permitted in production or staging' },
);

// 2.2 Rejects STORAGE_DRIVER="local" in staging
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      NODE_ENV: 'staging',
      STORAGE_DRIVER: 'local',
    }),
  '2.2 Rejects STORAGE_DRIVER="local" in staging',
  { expectedSnippet: 'Local filesystem storage (STORAGE_DRIVER="local") is not permitted in production or staging' },
);

// 2.3 Rejects insecure HTTP cloud storage endpoint
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      STORAGE_DRIVER: 'r2',
      R2_ENDPOINT: 'http://cf-account-id.r2.cloudflarestorage.com',
    }),
  '2.3 Rejects insecure HTTP cloud storage endpoint',
  { expectedSnippet: 'must use HTTPS' },
);

// 2.4 Rejects cloud storage driver with missing credentials
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      STORAGE_DRIVER: 'r2',
      R2_ACCESS_KEY_ID: '',
    }),
  '2.4 Rejects cloud storage with empty access key',
  { expectedSnippet: 'requires a valid R2_ACCESS_KEY_ID' },
);

// 2.5 Preserves STORAGE_DRIVER="local" in development
{
  const devRes = validateConfig(ApiConfigSchema, {
    NODE_ENV: 'development',
    DATABASE_URL: 'postgresql://localhost:5432/devdb',
    JWT_SECRET: 'development_jwt_secret_min_32_characters_long',
    STORAGE_DRIVER: 'local',
  });
  assert(devRes.STORAGE_DRIVER === 'local', '2.5 Preserves STORAGE_DRIVER="local" in development');
}

// ============================================================================
// SUITE 3: Cryptographic Key Validation (Hex & Base64)
// ============================================================================
console.log('\n--- Suite 3: Cryptographic Key Validation (Hex & Base64) ---');

// 3.1 Valid 64-char hex key accepted
assert(isValid32ByteKey(validProdHexKey), '3.1 Canonical 64-character hex key is accepted');

// 3.2 Valid canonical 44-char base64 key accepted
assert(isValid32ByteKey(validProdBase64Key), '3.2 Canonical 44-character padded base64 key is accepted');

// 3.3 Hex key with invalid length rejected (63 chars)
assert(!isValid32ByteKey(validProdHexKey.slice(0, 63)), '3.3 Hex key with 63 chars rejected');

// 3.4 Non-hex characters in 64-char string rejected
assert(!isValid32ByteKey(validProdHexKey.slice(0, 63) + 'Z'), '3.4 Non-hex characters rejected');

// 3.5 Non-canonical Base64 key rejected (corrupted padding bits)
{
  const b64Alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const rawBuf = crypto.randomBytes(32);
  const canonicalB64 = rawBuf.toString('base64');
  const char43 = canonicalB64.charAt(42);
  const canonicalIdx = b64Alphabet.indexOf(char43);
  // Add 1 to index to toggle unused padding bit while keeping identical 32 data bytes
  const nonCanonicalChar = b64Alphabet[canonicalIdx + 1];
  const nonCanonicalB64 = canonicalB64.slice(0, 42) + nonCanonicalChar + '=';

  const dec = Buffer.from(nonCanonicalB64, 'base64');
  const isDecodable = dec.length === 32 && dec.equals(rawBuf);
  const isRejectedByValidator = !isValid32ByteKey(nonCanonicalB64);
  assert(
    isDecodable && isRejectedByValidator,
    '3.5 Rejects non-canonical Base64 key that Node Buffer would permissively accept',
  );
}

// 3.6 Unpadded Base64 key rejected (43 chars without '=')
assert(
  !isValid32ByteKey(validProdBase64Key.slice(0, 43)),
  '3.6 Rejects unpadded Base64 key (43 chars)',
);

// 3.7 Arbitrary 32-character ASCII password rejected (needs 32 decoded bytes, not 32 chars)
assert(!isValid32ByteKey('MySuperSecretPassword12345678901'), '3.7 Rejects 32-character plain ASCII string');

// ============================================================================
// SUITE 4: MFA Key Map & Version Management
// ============================================================================
console.log('\n--- Suite 4: MFA Key Map & Version Management ---');

// 4.1 Rejects duplicate key versions after normalization (e.g. "v1" and "V1")
{
  const duplicateJson = `{"v1":"${validProdHexKey}","V1":"${validProdHexKey}"}`;
  const res = parseAndValidateKeyMap(duplicateJson);
  assert(!res.valid && (res.error?.includes('Duplicate key') || false), '4.1 Rejects duplicate key versions after normalization ("v1" and "V1")');
}

// 4.2 Rejects literal duplicate key versions in JSON
{
  const rawDuplicateJson = `{"v1":"${validProdHexKey}","v1":"${validProdHexKey}"}`;
  const res = parseAndValidateKeyMap(rawDuplicateJson);
  assert(!res.valid && (res.error?.includes('Duplicate key') || false), '4.2 Rejects literal duplicate key versions in JSON');
}

// 4.3 Missing active key version in production throws error
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      MFA_ENCRYPTION_KEY: '',
      MFA_KEY_VERSION: 'v2',
      MFA_ENCRYPTION_KEYS: JSON.stringify({ v1: validProdHexKey }),
    }),
  '4.3 Rejects when active key version "v2" is missing from MFA_ENCRYPTION_KEYS',
  { expectedSnippet: 'no active 32-byte key is configured for version "v2"' },
);

// 4.4 Preserves older keys in key map for decryption compatibility
{
  const olderKey = crypto.randomBytes(32).toString('hex');
  const activeKey = crypto.randomBytes(32).toString('hex');
  const res = parseAndValidateKeyMap(
    JSON.stringify({ v1: olderKey, v2: activeKey }),
  );
  assert(
    res.valid && res.keys.size === 2 && res.keys.get('v1') === olderKey && res.keys.get('v2') === activeKey,
    '4.4 Preserves previous key "v1" and active key "v2" for decryption compatibility',
  );
}

// ============================================================================
// SUITE 5: Staging & Production Security Parity
// ============================================================================
console.log('\n--- Suite 5: Staging & Production Security Parity ---');

// 5.1 Rejects missing JWT_SECRET placeholder in staging
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      NODE_ENV: 'staging',
      JWT_SECRET: 'REPLACE_WITH_A_RANDOM_VALUE_FOR_JWT_SECRET',
    }),
  '5.1 Staging rejects JWT_SECRET placeholder',
  { expectedSnippet: 'cannot use development placeholders in JWT_SECRET' },
);

// 5.2 Rejects missing MFA_ENCRYPTION_KEY in staging
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      NODE_ENV: 'staging',
      MFA_ENCRYPTION_KEY: '',
      MFA_ENCRYPTION_KEYS: '',
    }),
  '5.2 Staging rejects missing MFA_ENCRYPTION_KEY',
  { expectedSnippet: 'MFA_ENCRYPTION_KEY is required in production/staging' },
);

// 5.3 Rejects missing MFA_RECOVERY_PEPPER in staging
expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      NODE_ENV: 'staging',
      MFA_RECOVERY_PEPPER: '',
    }),
  '5.3 Staging rejects missing MFA_RECOVERY_PEPPER',
  { expectedSnippet: 'MFA_RECOVERY_PEPPER is required in production/staging' },
);

// ============================================================================
// SUITE 6: Security Verification — Zero Secret Leakage
// ============================================================================
console.log('\n--- Suite 6: Security Verification — Zero Secret Leakage ---');

const sensitivePassword = 'super_secret_ultra_sensitive_database_password_9999!';
const sensitiveJwt = 'sensitive_jwt_token_secret_value_not_to_be_leaked_32chars!';

expectThrow(
  () =>
    validateConfig(ApiConfigSchema, {
      ...baseValidProdEnv,
      DATABASE_URL: `postgresql://user:${sensitivePassword}@ep-prod.aws.neon.tech:5432/neondb`, // missing ssl
      JWT_SECRET: sensitiveJwt,
    }),
  '6.1 Validation error NEVER leaks database password or connection string',
  {
    expectedSnippet: 'DATABASE_URL',
    mustNotContain: [sensitivePassword, 'user:', sensitiveJwt],
  },
);

// ============================================================================
// SUITE 7: Actual API & Worker Startup Subprocess Enforcement
// ============================================================================
console.log('\n--- Suite 7: Subprocess Startup Enforcement (API & Worker) ---');

// 7.1 Actual API startup aborts when launched with invalid production configuration
{
  const apiDistPath = path.resolve(process.cwd(), 'apps/api/dist/main.js');
  const result = spawnSync(process.execPath, [apiDistPath], {
    env: {
      PATH: process.env.PATH,
      SYSTEMROOT: process.env.SYSTEMROOT,
      NODE_ENV: 'production',
      JWT_SECRET: 'REPLACE_WITH_A_RANDOM_VALUE',
    },
    encoding: 'utf-8',
    timeout: 10000,
  });

  const output = (result.stdout || '') + (result.stderr || '');
  assert(
    result.status === 1,
    `7.1 API process exits with status 1 on invalid production config (got ${result.status})`,
  );
  assert(
    output.includes('CRITICAL: Server startup aborted due to configuration errors') ||
    output.includes('Environment configuration validation failed on startup'),
    '7.1 API process logs critical abort message on invalid production config',
  );
  assert(
    !output.includes('REPLACE_WITH_A_RANDOM_VALUE'),
    '7.1 API startup logs do not echo raw secret value',
  );
}

// 7.2 Actual Worker startup aborts when launched with invalid production configuration
{
  const workerDistPath = path.resolve(process.cwd(), 'apps/worker/dist/main.js');
  const result = spawnSync(process.execPath, [workerDistPath], {
    env: {
      PATH: process.env.PATH,
      SYSTEMROOT: process.env.SYSTEMROOT,
      NODE_ENV: 'production',
      STORAGE_DRIVER: 'local', // disallowed in production
      REDIS_URL: 'redis://default:REPLACE_WITH_REDIS_PASSWORD@localhost:6379',
    },
    encoding: 'utf-8',
    timeout: 10000,
  });

  const output = (result.stdout || '') + (result.stderr || '');
  assert(
    result.status === 1,
    `7.2 Worker process exits with status 1 on invalid production config (got ${result.status})`,
  );
  assert(
    output.includes('CRITICAL: Worker startup aborted due to configuration errors') ||
    output.includes('Environment configuration validation failed on startup'),
    '7.2 Worker process logs critical abort message on invalid production config',
  );
  assert(
    !output.includes('REPLACE_WITH_REDIS_PASSWORD'),
    '7.2 Worker startup logs do not echo raw secret value',
  );
}

// ============================================================================
// Final Results
// ============================================================================
console.log('\n========================================================================');
console.log(`Results: ${passCount} PASSED, ${failCount} FAILED out of ${passCount + failCount} assertions.`);
console.log('========================================================================\n');

if (failCount > 0) {
  process.exit(1);
}

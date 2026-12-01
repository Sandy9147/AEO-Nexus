import { z } from 'zod';

export const EnvironmentSchema = z.enum(['development', 'test', 'staging', 'production']);
export type Environment = z.infer<typeof EnvironmentSchema>;

/**
 * Checks whether the environment is a strict production or staging deployment.
 */
export function isProductionOrStaging(env?: string | null): boolean {
  return env === 'production' || env === 'staging';
}

/**
 * Checks whether a value matches known development or documentation placeholders.
 * Note: Does NOT reject strings merely for containing the word "secret" in legitimate credentials.
 */
export function isPlaceholderValue(val?: string | null): boolean {
  if (!val) return false;
  const lower = val.toLowerCase().trim();
  return (
    lower.includes('replace_with') ||
    lower.includes('change_in_production') ||
    lower.includes('0123456789abcdef0123456789abcdef') ||
    lower.includes('dev_jwt_secret') ||
    lower.includes('dev_secret') ||
    lower.includes('your_password') ||
    lower.includes('sample-pooler') ||
    lower.includes('ep-sample') ||
    lower.includes('placeholder') ||
    lower.includes('default_secret') ||
    lower.includes('aeo_nexus_dev') ||
    lower.includes('example.com') ||
    /^(.)\1{31,}$/.test(lower) || // repeated characters e.g. 'aaaaa...'
    lower === '12345678901234567890123456789012'
  );
}

/**
 * Strictly verifies whether a key string is exactly 32 decoded bytes (256 bits),
 * formatted as canonical 64 hexadecimal characters or canonical padded Base64 (44 chars ending in '=').
 *
 * Re-encodes parsed bytes to ensure canonical representation and reject non-canonical
 * or malformed bit patterns that Node.js Buffer decoding might permissively accept.
 */
export function isValid32ByteKey(key?: string | null): boolean {
  if (!key) return false;
  const trimmed = key.trim();

  // Exactly 64 hex characters (32 bytes = 64 hex chars)
  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    try {
      const buf = Buffer.from(trimmed, 'hex');
      if (buf.length !== 32) return false;
      return buf.toString('hex').toLowerCase() === trimmed.toLowerCase();
    } catch {
      return false;
    }
  }

  // Canonical padded Base64 for 32 bytes:
  // 32 bytes * 8 = 256 bits -> 42 sextets + 4 bits -> 43 base64 characters + 1 '=' padding char = exactly 44 characters.
  if (/^[A-Za-z0-9+/]{43}=$/.test(trimmed)) {
    try {
      const buf = Buffer.from(trimmed, 'base64');
      if (buf.length !== 32) return false;
      // Round-trip verification:
      // Node's Buffer.from('...', 'base64') ignores unused padding bits in the 43rd char,
      // but buf.toString('base64') re-encodes canonical Base64.
      // If round-trip doesn't match trimmed, it was non-canonical or malformed!
      return buf.toString('base64') === trimmed;
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Parses and validates the MFA_ENCRYPTION_KEYS JSON map.
 * Validates every key entry, detects duplicate version identifiers after normalization,
 * and preserves older keys required to decrypt existing encrypted secrets.
 */
export function parseAndValidateKeyMap(
  jsonString?: string | null,
): { valid: boolean; keys: Map<string, string>; error?: string } {
  const keys = new Map<string, string>();
  if (!jsonString || jsonString.trim().length === 0 || jsonString === 'undefined') {
    return { valid: true, keys };
  }

  const trimmedJson = jsonString.trim();

  // Pre-parse check: detect duplicate keys in raw JSON string (which JSON.parse silently overwrites)
  const rawKeyRegex = /"([^"\\]+)"\s*:/g;
  const rawKeys: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = rawKeyRegex.exec(trimmedJson)) !== null) {
    rawKeys.push(m[1]);
  }

  const seenNormalizedKeys = new Set<string>();
  for (const rawKey of rawKeys) {
    const normalized = rawKey.trim().toLowerCase();
    if (seenNormalizedKeys.has(normalized)) {
      return {
        valid: false,
        keys,
        error: `Duplicate key version identifier "${rawKey}" (normalized: "${normalized}") found in MFA_ENCRYPTION_KEYS JSON map.`,
      };
    }
    seenNormalizedKeys.add(normalized);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmedJson);
  } catch (e: unknown) {
    return {
      valid: false,
      keys,
      error: `Malformed JSON in key map (${(e as Error)?.message || String(e)})`,
    };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return {
      valid: false,
      keys,
      error: 'Key map must be a JSON object mapping version identifiers to 32-byte keys.',
    };
  }

  for (const [version, keyVal] of Object.entries(parsed as Record<string, unknown>)) {
    const normalizedVersion = version.trim().toLowerCase();
    if (!normalizedVersion || !/^v\d+$/i.test(normalizedVersion)) {
      return {
        valid: false,
        keys,
        error: `Invalid key version identifier "${version}". Expected format like "v1", "v2".`,
      };
    }
    if (typeof keyVal !== 'string') {
      return {
        valid: false,
        keys,
        error: `Key for version "${version}" must be a string.`,
      };
    }
    if (!isValid32ByteKey(keyVal)) {
      return {
        valid: false,
        keys,
        error: `Key for version "${version}" must be exactly 32 bytes (canonical 64 hex or 44 base64 characters).`,
      };
    }
    if (isPlaceholderValue(keyVal)) {
      return {
        valid: false,
        keys,
        error: `Key for version "${version}" contains a disallowed placeholder value.`,
      };
    }
    keys.set(normalizedVersion, keyVal);
  }

  return { valid: true, keys };
}

/**
 * Parses and validates PostgreSQL connection URLs (DATABASE_URL and DIRECT_URL)
 * using the WHATWG URL API. Enforces SSL policy in production and staging while
 * ensuring no credentials or connection secrets are leaked in error messages.
 */
export function validateDatabaseUrl(
  urlStr: string,
  fieldName: 'DATABASE_URL' | 'DIRECT_URL',
  isStrict: boolean,
): { valid: boolean; error?: string } {
  if (!urlStr || typeof urlStr !== 'string' || urlStr.trim().length === 0) {
    return { valid: false, error: `${fieldName} is required.` };
  }

  if (isPlaceholderValue(urlStr)) {
    return {
      valid: false,
      error: `${fieldName} contains a disallowed development placeholder credential.`,
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(urlStr);
  } catch {
    return {
      valid: false,
      error: `${fieldName} must be a valid connection URL.`,
    };
  }

  // Validate protocol
  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    return {
      valid: false,
      error: `${fieldName} must use postgresql: or postgres: protocol scheme.`,
    };
  }

  // Validate hostname
  if (!parsed.hostname) {
    return {
      valid: false,
      error: `${fieldName} is missing a host address.`,
    };
  }

  if (isStrict) {
    const hostLower = parsed.hostname.toLowerCase();
    if (
      hostLower === 'localhost' ||
      hostLower === '127.0.0.1' ||
      hostLower === '::1' ||
      hostLower === '0.0.0.0'
    ) {
      return {
        valid: false,
        error: `${fieldName} must not target localhost or loopback addresses in production/staging.`,
      };
    }

    const sslmodeParams = parsed.searchParams.getAll('sslmode').map((v) => decodeURIComponent(v).trim().toLowerCase());
    const sslParams = parsed.searchParams.getAll('ssl').map((v) => decodeURIComponent(v).trim().toLowerCase());

    const insecureSslModes = ['disable', 'allow', 'prefer'];
    const insecureSslFlags = ['false', '0', 'off', 'no'];
    const secureSslModes = ['require', 'verify-ca', 'verify-full'];
    const secureSslFlags = ['true', '1'];

    // Reject explicitly insecure parameters
    for (const mode of sslmodeParams) {
      if (insecureSslModes.includes(mode)) {
        return {
          valid: false,
          error: `${fieldName} specifies insecure sslmode="${mode}". Production/staging requires secure SSL (require, verify-ca, or verify-full).`,
        };
      }
    }

    for (const flag of sslParams) {
      if (insecureSslFlags.includes(flag)) {
        return {
          valid: false,
          error: `${fieldName} specifies insecure ssl="${flag}". Production/staging requires SSL to be enabled.`,
        };
      }
    }

    // Check for parameter pollution or conflicting duplicate parameters
    if (sslmodeParams.length > 1) {
      const uniqueModes = new Set(sslmodeParams);
      if (uniqueModes.size > 1) {
        return {
          valid: false,
          error: `${fieldName} contains conflicting duplicate "sslmode" parameters.`,
        };
      }
    }

    if (sslParams.length > 1) {
      const uniqueFlags = new Set(sslParams);
      if (uniqueFlags.size > 1) {
        return {
          valid: false,
          error: `${fieldName} contains conflicting duplicate "ssl" parameters.`,
        };
      }
    }

    const hasSecureSslMode = sslmodeParams.some((m) => secureSslModes.includes(m));
    const hasSecureSslFlag = sslParams.some((f) => secureSslFlags.includes(f));

    if (!hasSecureSslMode && !hasSecureSslFlag) {
      if (sslmodeParams.length > 0) {
        return {
          valid: false,
          error: `${fieldName} specifies unrecognized sslmode parameter. Expected require, verify-ca, or verify-full.`,
        };
      }
      return {
        valid: false,
        error: `${fieldName} must enforce SSL in production/staging (e.g. ?sslmode=require, sslmode=verify-ca, or sslmode=verify-full).`,
      };
    }
  }

  return { valid: true };
}

export const ApiConfigSchema = z
  .object({
    NODE_ENV: EnvironmentSchema.default('development'),
    PORT: z.coerce.number().min(1).max(65535).default(4000),
    APP_NAME: z.string().default('AEO Nexus API'),
    DATABASE_URL: z
      .string({
        required_error: 'DATABASE_URL is required.',
      })
      .describe('Neon pooled connection string for runtime application queries'),
    DIRECT_URL: z
      .string()
      .optional()
      .describe('Neon direct connection string for Prisma migrations'),
    REDIS_URL: z
      .string()
      .describe('Redis connection string for BullMQ queues and distributed rate limiting')
      .default('redis://localhost:6379'),
    JWT_SECRET: z
      .string({
        required_error: 'JWT_SECRET is required and must contain at least 32 characters.',
      })
      .min(32, 'JWT_SECRET must be at least 32 characters of high-entropy cryptographic material.'),
    JWT_EXPIRES_IN: z.string().default('1d'),
    JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters.').optional(),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
    CORS_ORIGINS: z
      .string()
      .default(
        'http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003,http://localhost:3004',
      ),

    // Express Reverse Proxy Trust Configuration ("false", "true", hop count e.g. "1", or "loopback")
    TRUST_PROXY: z
      .string()
      .default('false')
      .refine(
        (val) => {
          const trimmed = val.trim().toLowerCase();
          if (trimmed === 'false' || trimmed === 'true' || trimmed === 'loopback' || trimmed === 'linklocal' || trimmed === 'uniquelocal') {
            return true;
          }
          if (/^\d+$/.test(trimmed)) {
            const hops = Number(trimmed);
            return Number.isInteger(hops) && hops >= 0 && hops <= 10;
          }
          return false;
        },
        {
          message:
            'TRUST_PROXY must be "false", "true", "loopback", "linklocal", "uniquelocal", or an integer hop count between 0 and 10.',
        },
      ),

    // Multi-Factor Authentication (MFA) & Encryption Configuration
    MFA_ENCRYPTION_KEY: z.string().optional(),
    MFA_KEY_VERSION: z
      .string()
      .regex(/^v\d+$/i, 'MFA_KEY_VERSION must follow version format e.g. "v1", "v2"')
      .default('v1'),
    MFA_ENCRYPTION_KEYS: z.string().optional(),
    MFA_RECOVERY_PEPPER: z.string().optional(),

    // Object Storage Configuration
    STORAGE_DRIVER: z.enum(['local', 'r2', 's3']).default('local'),
    R2_BUCKET: z.string().optional(),
    S3_BUCKET: z.string().optional(),
    R2_ACCESS_KEY_ID: z.string().optional(),
    AWS_ACCESS_KEY_ID: z.string().optional(),
    R2_SECRET_ACCESS_KEY: z.string().optional(),
    AWS_SECRET_ACCESS_KEY: z.string().optional(),
    R2_ENDPOINT: z.string().optional(),
    S3_ENDPOINT: z.string().optional(),
    R2_PUBLIC_DOMAIN: z.string().optional(),

    // Transactional Email Configuration
    EMAIL_PROVIDER: z.enum(['mock', 'resend', 'smtp']).default('mock'),
    RESEND_API_KEY: z.string().optional(),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.coerce.number().optional(),
    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),
    EMAIL_FROM: z.string().default('AEO Nexus <notifications@aeonexus.com>'),

    // Frontend Portal URLs
    PUBLIC_WEB_URL: z.string().url().default('http://localhost:3000'),
    CUSTOMER_WEB_URL: z.string().url().default('http://localhost:3001'),
    AGENCY_WEB_URL: z.string().url().default('http://localhost:3002'),
    ADMIN_WEB_URL: z.string().url().default('http://localhost:3003'),
    SUPERADMIN_WEB_URL: z.string().url().default('http://localhost:3004'),
    API_URL: z.string().url().default('http://localhost:4000'),
  })
  .superRefine((data, ctx) => {
    const isStrict = isProductionOrStaging(data.NODE_ENV);

    // 1. JWT_SECRET Validation
    if (isStrict) {
      if (isPlaceholderValue(data.JWT_SECRET)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['JWT_SECRET'],
          message:
            'CRITICAL: Production/staging cannot use development placeholders in JWT_SECRET. Supply a cryptographically random secret of at least 32 characters.',
        });
      }
    }

    // 2. JWT_REFRESH_SECRET Validation (if configured)
    if (data.JWT_REFRESH_SECRET && isStrict) {
      if (isPlaceholderValue(data.JWT_REFRESH_SECRET)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['JWT_REFRESH_SECRET'],
          message:
            'CRITICAL: Production/staging cannot use development placeholders in JWT_REFRESH_SECRET.',
        });
      }
    }

    // 3. Database URL Validation
    const dbValidation = validateDatabaseUrl(data.DATABASE_URL, 'DATABASE_URL', isStrict);
    if (!dbValidation.valid) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['DATABASE_URL'],
        message: `CRITICAL: ${dbValidation.error}`,
      });
    }

    // DIRECT_URL is mandatory in production/staging for Prisma migrations
    if (isStrict) {
      if (!data.DIRECT_URL) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['DIRECT_URL'],
          message:
            'CRITICAL: DIRECT_URL is required in production/staging for reliable Prisma schema migrations.',
        });
      } else {
        const directValidation = validateDatabaseUrl(data.DIRECT_URL, 'DIRECT_URL', isStrict);
        if (!directValidation.valid) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['DIRECT_URL'],
            message: `CRITICAL: ${directValidation.error}`,
          });
        }
      }
    } else if (data.DIRECT_URL) {
      const directValidation = validateDatabaseUrl(data.DIRECT_URL, 'DIRECT_URL', false);
      if (!directValidation.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['DIRECT_URL'],
          message: `CRITICAL: ${directValidation.error}`,
        });
      }
    }

    // 4. Multi-Factor Authentication (MFA) & Encryption Validation
    const activeVersion = (data.MFA_KEY_VERSION || 'v1').trim().toLowerCase();
    const hasDirectKey = Boolean(data.MFA_ENCRYPTION_KEY && data.MFA_ENCRYPTION_KEY.trim().length > 0 && data.MFA_ENCRYPTION_KEY !== 'undefined');
    const hasKeysJson = Boolean(data.MFA_ENCRYPTION_KEYS && data.MFA_ENCRYPTION_KEYS.trim().length > 0 && data.MFA_ENCRYPTION_KEYS !== 'undefined');

    // Parse and validate MFA_ENCRYPTION_KEYS JSON map if provided in any environment
    let parsedKeyMap: { valid: boolean; keys: Map<string, string>; error?: string } = { valid: true, keys: new Map() };
    if (hasKeysJson) {
      parsedKeyMap = parseAndValidateKeyMap(data.MFA_ENCRYPTION_KEYS);
      if (!parsedKeyMap.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_ENCRYPTION_KEYS'],
          message: `CRITICAL: ${parsedKeyMap.error || 'Invalid MFA_ENCRYPTION_KEYS JSON configuration.'}`,
        });
      }
    }

    // Validate direct key format if provided
    if (hasDirectKey) {
      if (!isValid32ByteKey(data.MFA_ENCRYPTION_KEY)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_ENCRYPTION_KEY'],
          message:
            'MFA_ENCRYPTION_KEY must be a 64-character hexadecimal or canonical 44-character base64 string representing exactly 32 bytes.',
        });
      }
      if (isStrict && isPlaceholderValue(data.MFA_ENCRYPTION_KEY)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_ENCRYPTION_KEY'],
          message:
            'CRITICAL: Production/staging cannot use placeholders in MFA_ENCRYPTION_KEY.',
        });
      }
    }

    // Strict Production/Staging MFA enforcement
    if (isStrict) {
      if (!hasDirectKey && !hasKeysJson) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_ENCRYPTION_KEY'],
          message:
            'CRITICAL: MFA_ENCRYPTION_KEY is required in production/staging. Supply a 64-character hex or 44-character base64 32-byte key.',
        });
      } else {
        // Verify active key version is configured
        let hasActiveVersionKey = false;
        if (hasDirectKey && activeVersion === 'v1') {
          hasActiveVersionKey = true;
        } else if (hasKeysJson && parsedKeyMap.valid && parsedKeyMap.keys.has(activeVersion)) {
          hasActiveVersionKey = true;
        }

        if (!hasActiveVersionKey) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['MFA_ENCRYPTION_KEY'],
            message: `CRITICAL: In production/staging, no active 32-byte key is configured for version "${activeVersion}". Configure MFA_ENCRYPTION_KEY or entry "${activeVersion}" in MFA_ENCRYPTION_KEYS.`,
          });
        }
      }

      // MFA_RECOVERY_PEPPER validation in production/staging
      if (!data.MFA_RECOVERY_PEPPER || data.MFA_RECOVERY_PEPPER.trim().length < 32) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_RECOVERY_PEPPER'],
          message:
            'CRITICAL: MFA_RECOVERY_PEPPER is required in production/staging and must be at least 32 characters of high-entropy secret material.',
        });
      } else if (isPlaceholderValue(data.MFA_RECOVERY_PEPPER)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['MFA_RECOVERY_PEPPER'],
          message:
            'CRITICAL: Production/staging cannot use placeholder values in MFA_RECOVERY_PEPPER.',
        });
      }
    }

    // 5. Storage Driver Validation
    if (isStrict) {
      if (data.STORAGE_DRIVER === 'local') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['STORAGE_DRIVER'],
          message:
            'CRITICAL: Local filesystem storage (STORAGE_DRIVER="local") is not permitted in production or staging. An approved cloud storage driver ("r2" or "s3") must be configured.',
        });
      }
    }

    const isCloudStorage = data.STORAGE_DRIVER === 'r2' || data.STORAGE_DRIVER === 's3';
    if (isCloudStorage) {
      const isR2 = data.STORAGE_DRIVER === 'r2';
      const bucket = isR2 ? data.R2_BUCKET : (data.S3_BUCKET || data.R2_BUCKET);
      const accessKey = isR2 ? data.R2_ACCESS_KEY_ID : (data.AWS_ACCESS_KEY_ID || data.R2_ACCESS_KEY_ID);
      const secretKey = isR2 ? data.R2_SECRET_ACCESS_KEY : (data.AWS_SECRET_ACCESS_KEY || data.R2_SECRET_ACCESS_KEY);
      const endpoint = isR2 ? data.R2_ENDPOINT : (data.S3_ENDPOINT || data.R2_ENDPOINT);

      const bucketField = isR2 ? 'R2_BUCKET' : 'S3_BUCKET';
      const accessKeyField = isR2 ? 'R2_ACCESS_KEY_ID' : 'AWS_ACCESS_KEY_ID';
      const secretKeyField = isR2 ? 'R2_SECRET_ACCESS_KEY' : 'AWS_SECRET_ACCESS_KEY';
      const endpointField = isR2 ? 'R2_ENDPOINT' : 'S3_ENDPOINT';

      if (!bucket || bucket.trim().length === 0 || isPlaceholderValue(bucket)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [bucketField],
          message: `Cloud storage driver "${data.STORAGE_DRIVER}" requires a valid ${bucketField} name without placeholders.`,
        });
      }

      if (!accessKey || accessKey.trim().length < 8 || isPlaceholderValue(accessKey)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [accessKeyField],
          message: `Cloud storage driver "${data.STORAGE_DRIVER}" requires a valid ${accessKeyField} (min 8 characters).`,
        });
      }

      if (!secretKey || secretKey.trim().length < 16 || isPlaceholderValue(secretKey)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [secretKeyField],
          message: `Cloud storage driver "${data.STORAGE_DRIVER}" requires a valid ${secretKeyField} (min 16 characters).`,
        });
      }

      if (!endpoint || endpoint.trim().length === 0 || isPlaceholderValue(endpoint)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [endpointField],
          message: `Cloud storage driver "${data.STORAGE_DRIVER}" requires an endpoint URL (${endpointField}).`,
        });
      } else {
        try {
          const epUrl = new URL(endpoint);
          if (epUrl.protocol !== 'https:') {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: [endpointField],
              message: `Cloud storage endpoint ${endpointField} must use HTTPS. Insecure HTTP endpoints ("${epUrl.protocol}") are rejected.`,
            });
          }
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [endpointField],
            message: `Cloud storage endpoint ${endpointField} is not a valid URL.`,
          });
        }
      }
    }
  });

export type ApiConfig = z.infer<typeof ApiConfigSchema>;

export const WorkerConfigSchema = z
  .object({
    NODE_ENV: EnvironmentSchema.default('development'),
    REDIS_URL: z
      .string({ required_error: 'REDIS_URL is required.' })
      .default('redis://localhost:6379'),
    DATABASE_URL: z.string().optional(),
    DIRECT_URL: z.string().optional(),
    STORAGE_DRIVER: z.enum(['local', 'r2', 's3']).default('local'),
    R2_BUCKET: z.string().optional(),
    S3_BUCKET: z.string().optional(),
    R2_ACCESS_KEY_ID: z.string().optional(),
    AWS_ACCESS_KEY_ID: z.string().optional(),
    R2_SECRET_ACCESS_KEY: z.string().optional(),
    AWS_SECRET_ACCESS_KEY: z.string().optional(),
    R2_ENDPOINT: z.string().optional(),
    S3_ENDPOINT: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const isStrict = isProductionOrStaging(data.NODE_ENV);

    // Redis URL validation
    if (isStrict) {
      if (isPlaceholderValue(data.REDIS_URL)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['REDIS_URL'],
          message: 'CRITICAL: REDIS_URL cannot use placeholder credentials in production/staging.',
        });
      }
    }

    // Database URL validation (if provided)
    if (data.DATABASE_URL) {
      const dbRes = validateDatabaseUrl(data.DATABASE_URL, 'DATABASE_URL', isStrict);
      if (!dbRes.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['DATABASE_URL'],
          message: `CRITICAL: ${dbRes.error}`,
        });
      }
    }

    // Direct URL validation (if provided)
    if (data.DIRECT_URL) {
      const directRes = validateDatabaseUrl(data.DIRECT_URL, 'DIRECT_URL', isStrict);
      if (!directRes.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['DIRECT_URL'],
          message: `CRITICAL: ${directRes.error}`,
        });
      }
    }

    // Storage driver validation
    if (isStrict && data.STORAGE_DRIVER === 'local') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['STORAGE_DRIVER'],
        message:
          'CRITICAL: Local filesystem storage (STORAGE_DRIVER="local") is not permitted in production or staging.',
      });
    }

    const isCloud = data.STORAGE_DRIVER === 'r2' || data.STORAGE_DRIVER === 's3';
    if (isCloud) {
      const isR2 = data.STORAGE_DRIVER === 'r2';
      const endpoint = isR2 ? data.R2_ENDPOINT : (data.S3_ENDPOINT || data.R2_ENDPOINT);
      const endpointField = isR2 ? 'R2_ENDPOINT' : 'S3_ENDPOINT';
      if (!endpoint || isPlaceholderValue(endpoint)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [endpointField],
          message: `Cloud storage endpoint ${endpointField} is required.`,
        });
      } else {
        try {
          const epUrl = new URL(endpoint);
          if (epUrl.protocol !== 'https:') {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: [endpointField],
              message: `Cloud storage endpoint ${endpointField} must use HTTPS. Insecure HTTP endpoints are rejected.`,
            });
          }
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [endpointField],
            message: `Cloud storage endpoint ${endpointField} is not a valid URL.`,
          });
        }
      }
    }
  });

export type WorkerConfig = z.infer<typeof WorkerConfigSchema>;

export const WebConfigSchema = z.object({
  NODE_ENV: EnvironmentSchema.default('development'),
  PORT: z.coerce.number(),
  NEXT_PUBLIC_APP_NAME: z.string().default('AEO Nexus'),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:4000'),
});

export type WebConfig = z.infer<typeof WebConfigSchema>;

/**
 * Validates environment configuration against a Zod schema.
 * Formats errors clearly while NEVER logging or leaking secret values.
 */
export function validateConfig<TOut, TDef extends z.ZodTypeDef = z.ZodTypeDef, TIn = unknown>(
  schema: z.ZodType<TOut, TDef, TIn>,
  env: Record<string, unknown> = process.env,
): TOut {
  const result = schema.safeParse(env);
  if (!result.success) {
    const issues = result.error.issues.map((issue) => {
      return `  - [${issue.path.join('.') || 'ROOT'}]: ${issue.message}`;
    });
    throw new Error(
      `Environment configuration validation failed on startup:\n${issues.join('\n')}`,
    );
  }
  return result.data;
}

/**
 * Converts a validated TRUST_PROXY string into an Express-compatible `trust proxy` setting.
 */
export function parseTrustProxySetting(val?: string | null): boolean | number | string {
  if (!val) return false;
  const trimmed = val.trim().toLowerCase();
  if (trimmed === 'false' || trimmed === '0') return false;
  if (trimmed === 'true') return true;
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

export const APP_PORTS = {
  PUBLIC_WEB: 3000,
  CUSTOMER_WEB: 3001,
  AGENCY_WEB: 3002,
  ADMIN_WEB: 3003,
  SUPERADMIN_WEB: 3004,
  API: 4000,
} as const;

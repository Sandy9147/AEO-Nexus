# AEO Nexus — Environment Configuration & Security Guide

## 1. Overview & Architecture

AEO Nexus uses a centralized, type-safe configuration schema defined in `packages/config/src/index.ts` via Zod. Environment variables are loaded at application boot time by both the API (`apps/api`) and the background worker (`apps/worker`), and validated against strict schemas before any network, database, Redis, or cryptographic services initialize.

### Security Guarantees
- **Fail-Closed in Production & Staging:** If `NODE_ENV=production` or `NODE_ENV=staging`, any missing required variable, placeholder string, weak key, insecure database connection string, or unapproved storage driver immediately halts startup with exit code 1.
- **Zero Secret Leakage:** Validation failure errors format variable names and failure reasons without echoing raw values. Sensitive secrets (`JWT_SECRET`, `MFA_ENCRYPTION_KEY`, `DATABASE_URL`, passwords) are never logged or returned in error payloads.
- **Strict Cryptographic Format Enforcement:** 32-byte cryptographic keys require canonical 64-character hexadecimal or canonical padded Base64 (44 characters ending with `=`). Re-encoded round-trip verification prevents non-canonical or malformed bit patterns that permissive decoders would silently accept.
- **Transport Security & SSL Policy:** Database connection strings in both production and staging must mandate SSL (`sslmode=require`, `sslmode=verify-ca`, or `sslmode=verify-full`, or `ssl=true`). Insecure connection strings (`sslmode=disable`, `sslmode=allow`, `sslmode=prefer`, `ssl=false`, or missing SSL parameters) are rejected.
- **Cloud Storage Enforcement:** Local filesystem storage (`STORAGE_DRIVER="local"`) is strictly rejected in production and staging. An approved cloud driver (`r2` or `s3`) with an HTTPS endpoint is required.

---

## 2. Environment Variable Registry

### A. Core Platform & Runtime
| Variable | Type | Prod & Staging Required? | Default / Fallback | Description |
| :--- | :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development \| test \| staging \| production` | Optional | `development` | Runtime environment mode |
| `PORT` | Number (1024-65535) | Optional | `4000` | Port on which the API listens |
| `LOG_LEVEL` | `error \| warn \| info \| debug` | Optional | `info` | Minimum winston/pino log level |
| `CORS_ORIGINS` | Comma-separated URLs | Optional | Localhost ports in dev | Allowed web origins |

### B. Database & Neon Serverless PostgreSQL
| Variable | Type | Prod & Staging Required? | Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `DATABASE_URL` | Postgres URI String | **Required** | Must use `postgresql:` or `postgres:` protocol; must include `sslmode=require`, `verify-ca`, `verify-full`, or `ssl=true`; no localhost/placeholders | Neon pooled runtime database connection string |
| `DIRECT_URL` | Postgres URI String | **Required** | Direct connection to Neon compute endpoint; required for Prisma migrations; same SSL rules as `DATABASE_URL`; no localhost/placeholders | Unpooled direct database connection string |

### C. Authentication, JWT & Cryptography
| Variable | Type | Prod & Staging Required? | Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `JWT_SECRET` | String | **Required** | Min 32 characters; no placeholders; reject weak repeated chars | HMAC signing key for user authentication tokens |
| `JWT_EXPIRES_IN` | String | Optional | `1d` | Token lifetime (e.g. `15m`, `1h`, `1d`) |
| `JWT_REFRESH_SECRET` | String | Optional | Min 32 characters if set; no placeholders | Key for refresh tokens |
| `JWT_REFRESH_EXPIRES_IN` | String | Optional | `7d` | Refresh token lifetime |
| `MFA_ENCRYPTION_KEY` | String | **Required (or in key map)** | Exactly 32 decoded bytes (canonical 64 hex or 44 base64 ending with `=`) | AES-256-GCM symmetric key for TOTP secrets at rest |
| `MFA_KEY_VERSION` | String | Optional | Must match format `v\d+` (default: `v1`) | Identifier for the active encryption key |
| `MFA_ENCRYPTION_KEYS` | JSON String (Key Map) | Optional | JSON map of `version: 32_byte_key`; duplicate versions rejected | Key rotation map for zero-downtime key rotation |
| `MFA_RECOVERY_PEPPER` | String | **Required** | Min 32 characters; no placeholders | Salt/pepper for hashing backup recovery codes |

### D. Cache & Queue (Redis / BullMQ)
| Variable | Type | Prod & Staging Required? | Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `REDIS_URL` | Redis / Rediss URI | Optional (Dev/Test) | `rediss://...` recommended in prod; no placeholders | Upstash / Redis connection string |

### E. Object Storage (Cloudflare R2 / AWS S3)
| Variable | Type | Prod & Staging Required? | Constraints | Description |
| :--- | :--- | :--- | :--- | :--- |
| `STORAGE_DRIVER` | `local \| r2 \| s3` | **Required** | `"local"` is rejected in prod/staging; must be `"r2"` or `"s3"` | Storage driver |
| `R2_BUCKET` / `S3_BUCKET` | String | Required if cloud driver | Valid bucket name without placeholders | Bucket for generated assets |
| `R2_ACCESS_KEY_ID` / `AWS_ACCESS_KEY_ID` | String | Required if cloud driver | Min 8 characters | Cloudflare R2 / AWS S3 Access Key ID |
| `R2_SECRET_ACCESS_KEY` / `AWS_SECRET_ACCESS_KEY` | String | Required if cloud driver | Min 16 characters | Cloudflare R2 / AWS S3 Secret Access Key |
| `R2_ENDPOINT` / `S3_ENDPOINT` | URL | Required if cloud driver | Must be a valid `https://` URL | Cloud storage endpoint |
| `R2_PUBLIC_DOMAIN` | URL | Optional | Public CDN / bucket base URL | Domain serving public assets |

### F. AI Providers & External Services
| Variable | Type | Prod & Staging Required? | Description |
| :--- | :--- | :--- | :--- |
| `OPENAI_API_KEY` | String | Optional (Per-provider) | OpenAI platform API key |
| `ANTHROPIC_API_KEY` | String | Optional (Per-provider) | Anthropic Claude API key |
| `GEMINI_API_KEY` | String | Optional (Per-provider) | Google Gemini API key |
| `DEEPSEEK_API_KEY` | String | Optional (Per-provider) | DeepSeek API key |

---

## 3. Cryptographic Key Generation Instructions

All cryptographic secrets must be generated using cryptographically secure pseudorandom number generators (CSPRNG). Never reuse passwords, dictionary phrases, or predictable patterns.

### Generating 32-Byte Keys (for `MFA_ENCRYPTION_KEY`, `JWT_SECRET`)
Using OpenSSL:
```bash
# Generate 64-character hexadecimal (32 bytes)
openssl rand -hex 32

# Or generate canonical 44-character base64 (32 bytes)
openssl rand -base64 32
```

Using Node.js:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Generating Recovery Pepper (for `MFA_RECOVERY_PEPPER`)
```bash
openssl rand -base64 36
```

### Rotating MFA Encryption Keys & Preserving Historical Keys
To rotate MFA encryption keys without invalidating existing encrypted TOTP secrets:
1. Generate a new 32-byte key: `NEW_KEY=$(openssl rand -hex 32)`.
2. Update `MFA_KEY_VERSION` to `"v2"`.
3. Provide `MFA_ENCRYPTION_KEYS` JSON string containing both the previous key (`"v1"`) and the new key (`"v2"`):
   ```env
   MFA_KEY_VERSION="v2"
   MFA_ENCRYPTION_KEYS='{"v1":"<HISTORICAL_KEY_V1>","v2":"<NEW_KEY_V2>"}'
   ```
4. Existing secrets encrypted with `"v1"` decrypt using `"v1"`; all newly generated secrets encrypt with `"v2"`.
5. The validator ensures no historical keys are silently dropped and rejects duplicate normalized version identifiers (e.g., `"v1"` and `"V1"`).

---

## 4. Development vs Staging vs Production Behavior

| Feature / Variable | Development (`development`) | Staging (`staging`) | Production (`production`) |
| :--- | :--- | :--- | :--- |
| **`.env` Auto-loading** | Auto-loads from project disk | Ignored (injected environment variables only) | Ignored (injected environment variables only) |
| **`JWT_SECRET`** | Min 32 chars required | Mandatory; placeholders rejected | Mandatory; placeholders rejected |
| **Database SSL** | Optional (allows local non-SSL) | Mandatory (`sslmode=require`, etc.) | Mandatory (`sslmode=require`, etc.) |
| **`DIRECT_URL`** | Optional | Mandatory for Neon migrations | Mandatory for Neon migrations |
| **MFA Keys & Pepper** | Optional | Mandatory; 32-byte canonical format | Mandatory; 32-byte canonical format |
| **`STORAGE_DRIVER`** | Allows `"local"` | Requires `"r2"` or `"s3"` (cloud only) | Requires `"r2"` or `"s3"` (cloud only) |
| **Storage Endpoint** | Allows HTTP in local mock | Must be `https://` | Must be `https://` |
| **Process Exit on Error**| Throws error | Process exits with code 1 | Process exits with code 1 |

---

## 5. Troubleshooting Common Validation Errors

| Validation Error | Cause | Remediation |
| :--- | :--- | :--- |
| `[DATABASE_URL]: DATABASE_URL must enforce SSL in production/staging` | The connection string is missing `?sslmode=require` or specifies `sslmode=disable` | Append `?sslmode=require` to your PostgreSQL connection string. |
| `[STORAGE_DRIVER]: Local filesystem storage (STORAGE_DRIVER="local") is not permitted in production or staging` | `STORAGE_DRIVER` is set to `"local"` or defaulted | Set `STORAGE_DRIVER="r2"` (or `"s3"`) and provide valid cloud storage credentials. |
| `[JWT_SECRET]: Production/staging cannot use development placeholders in JWT_SECRET` | The `.env` file contains a default placeholder string | Run `openssl rand -hex 32` and assign the generated string. |
| `[MFA_ENCRYPTION_KEY]: MFA_ENCRYPTION_KEY must be a 64-character hexadecimal or canonical 44-character base64 string` | Key length or padding is non-canonical | Run `openssl rand -hex 32` (yields 64 hex characters) and paste into `MFA_ENCRYPTION_KEY`. |
| `[DIRECT_URL]: DIRECT_URL is required in production/staging for reliable Prisma schema migrations` | Prisma direct connection URL is unset | Add `DIRECT_URL` pointing to the unpooled Neon database endpoint with SSL enabled. |

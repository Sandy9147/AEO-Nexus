import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  SetMetadata,
  Logger,
  Optional,
  Inject,
  OnModuleDestroy,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request, Response } from 'express';
import Redis from 'ioredis';
import * as crypto from 'crypto';
import { isProductionOrStaging } from '@aeo-nexus/config';

export const RATE_LIMIT_KEY = 'RATE_LIMIT_CONFIG';
export const RATE_LIMIT_REDIS_CLIENT = 'RATE_LIMIT_REDIS_CLIENT';

export type RateLimitScope = 'ip' | 'workspace_user' | 'workspace';

export interface RateLimitOptions {
  limit: number;
  windowSeconds: number;
  scope?: RateLimitScope;
  keyPrefix?: string;
}

export const RateLimit = (
  limit = 10,
  windowSeconds = 60,
  scope: RateLimitScope = 'ip',
  keyPrefix?: string,
) => SetMetadata(RATE_LIMIT_KEY, { limit, windowSeconds, scope, keyPrefix });

interface RateLimitDecision {
  allowed: boolean;
  count: number;
  remaining: number;
  resetAtMs: number;
  retryAfterMs: number;
}

interface RedisEvalClient {
  status?: string;
  connect?: () => Promise<void>;
  eval: (script: string, numkeys: number, ...args: Array<string | number>) => Promise<unknown>;
  quit?: () => Promise<unknown>;
  disconnect?: () => void;
}

/**
 * Atomic Redis sliding-window rate limiter Lua script.
 * Guarantees race-free admission under high concurrency using a single ZSET per bucket.
 */
export const SLIDING_WINDOW_LUA_SCRIPT = `
local key = KEYS[1]
local now = tonumber(ARGV[1])
local windowMs = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local member = ARGV[4]
local windowStart = now - windowMs

redis.call('ZREMRANGEBYSCORE', key, '-inf', windowStart)
local current = redis.call('ZCARD', key)

if current >= limit then
  local oldest = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
  local resetAt = now + windowMs
  if oldest[2] then
    resetAt = math.floor(tonumber(oldest[2]) + windowMs)
  end
  local retryAfterMs = math.max(1, resetAt - now)
  return {0, current, 0, resetAt, retryAfterMs}
end

redis.call('ZADD', key, now, member)
redis.call('PEXPIRE', key, windowMs + 1000)
local newCount = current + 1
local remaining = math.max(0, limit - newCount)
local oldestAfter = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
local resetAt = now + windowMs
if oldestAfter[2] then
  resetAt = math.floor(tonumber(oldestAfter[2]) + windowMs)
end
return {1, newCount, remaining, resetAt, 0}
`;

const MAX_DEV_MEMORY_BUCKETS = 5000;

@Injectable()
export class RateLimiterGuard implements CanActivate, OnModuleDestroy {
  private static readonly devMemoryStore = new Map<string, number[]>();
  private static sharedRedisClient: Redis | null = null;
  private static fallbackWarned = false;

  private readonly logger = new Logger(RateLimiterGuard.name);

  constructor(
    private readonly reflector: Reflector,
    @Optional()
    @Inject(RATE_LIMIT_REDIS_CLIENT)
    private readonly injectedRedis?: RedisEvalClient | null,
  ) {}

  private hashIdentifier(raw: string): string {
    return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 32);
  }

  private getRedisClient(): RedisEvalClient | null {
    if (this.injectedRedis !== undefined) {
      return this.injectedRedis;
    }

    if (process.env.RATE_LIMIT_DISABLE_REDIS === 'true' && !isProductionOrStaging(process.env.NODE_ENV)) {
      return null;
    }

    if (!RateLimiterGuard.sharedRedisClient) {
      const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
      const client = new Redis(redisUrl, {
        lazyConnect: true,
        maxRetriesPerRequest: 1,
        connectTimeout: 1500,
        enableOfflineQueue: false,
      });
      client.on('error', () => {
        // Handled per-request with environment-aware fail-closed/fallback policy; never log credentials or IPs
      });
      RateLimiterGuard.sharedRedisClient = client;
    }

    return RateLimiterGuard.sharedRedisClient;
  }

  private buildRateLimitKey(request: Request, options: RateLimitOptions): string {
    const scope = options.scope || 'ip';
    const routePattern =
      (request.route && typeof request.route.path === 'string'
        ? `${request.baseUrl || ''}${request.route.path}`
        : request.path) || 'unknown';
    const method = (request.method || 'GET').toUpperCase();
    const prefix = options.keyPrefix || `${method}:${routePattern}`;

    const reqWithAuth = request as Request & {
      user?: { id?: string };
      workspaceContext?: { workspaceId?: string };
    };

    if (scope === 'workspace_user') {
      const workspaceId =
        reqWithAuth.workspaceContext?.workspaceId ||
        (request.params?.workspaceId as string) ||
        (request.params?.id as string) ||
        'unknown-ws';
      const userId = reqWithAuth.user?.id || 'anon';
      return `rl:wsu:${workspaceId}:${userId}:${this.hashIdentifier(prefix)}`;
    }

    if (scope === 'workspace') {
      const workspaceId =
        reqWithAuth.workspaceContext?.workspaceId ||
        (request.params?.workspaceId as string) ||
        (request.params?.id as string) ||
        'unknown-ws';
      return `rl:ws:${workspaceId}:${this.hashIdentifier(prefix)}`;
    }

    // Default 'ip' scope: rely ONLY on Express-resolved request.ip (governed by deliberate `trust proxy`),
    // never directly on raw spoofable `x-forwarded-for`. Hash IP + optional email so neither is stored plaintext.
    const clientIp = request.ip || request.socket?.remoteAddress || '127.0.0.1';
    const email =
      request.body && typeof request.body === 'object' && 'email' in request.body && typeof request.body.email === 'string'
        ? request.body.email.trim().toLowerCase()
        : '';
    const identityHash = this.hashIdentifier(`${clientIp}|${email}`);
    return `rl:ip:${this.hashIdentifier(prefix)}:${identityHash}`;
  }

  private evaluateDevMemoryWindow(key: string, limit: number, windowMs: number, now: number): RateLimitDecision {
    const windowStart = now - windowMs;
    const existing = RateLimiterGuard.devMemoryStore.get(key) || [];
    const active = existing.filter((ts) => ts > windowStart);

    if (active.length >= limit) {
      const oldest = active[0] ?? now;
      const resetAtMs = oldest + windowMs;
      const retryAfterMs = Math.max(1, resetAtMs - now);
      RateLimiterGuard.devMemoryStore.set(key, active);
      return {
        allowed: false,
        count: active.length,
        remaining: 0,
        resetAtMs,
        retryAfterMs,
      };
    }

    // Enforce bounded memory size in dev/test fallback
    if (!RateLimiterGuard.devMemoryStore.has(key) && RateLimiterGuard.devMemoryStore.size >= MAX_DEV_MEMORY_BUCKETS) {
      const oldestKey = RateLimiterGuard.devMemoryStore.keys().next().value;
      if (oldestKey !== undefined) {
        RateLimiterGuard.devMemoryStore.delete(oldestKey);
      }
    }

    active.push(now);
    RateLimiterGuard.devMemoryStore.set(key, active);
    const oldest = active[0] ?? now;
    const resetAtMs = oldest + windowMs;

    return {
      allowed: true,
      count: active.length,
      remaining: Math.max(0, limit - active.length),
      resetAtMs,
      retryAfterMs: 0,
    };
  }

  private async evaluateRedisWindow(
    client: RedisEvalClient,
    key: string,
    limit: number,
    windowMs: number,
    now: number,
  ): Promise<RateLimitDecision> {
    if (client.connect && client.status && client.status !== 'ready' && client.status !== 'connecting') {
      await client.connect();
    }

    const member = `${now}:${crypto.randomUUID()}`;
    const rawResult = (await client.eval(
      SLIDING_WINDOW_LUA_SCRIPT,
      1,
      key,
      now,
      windowMs,
      limit,
      member,
    )) as Array<number | string>;

    if (!Array.isArray(rawResult) || rawResult.length < 5) {
      throw new Error('Malformed Redis rate-limiter response');
    }

    const allowed = Number(rawResult[0]) === 1;
    const count = Number(rawResult[1]);
    const remaining = Number(rawResult[2]);
    const resetAtMs = Number(rawResult[3]);
    const retryAfterMs = Number(rawResult[4]);

    return { allowed, count, remaining, resetAtMs, retryAfterMs };
  }

  private applyRateLimitHeaders(
    response: Response | undefined,
    limit: number,
    decision: RateLimitDecision,
  ): void {
    if (!response || typeof response.setHeader !== 'function') return;
    response.setHeader('X-RateLimit-Limit', String(limit));
    response.setHeader('X-RateLimit-Remaining', String(Math.max(0, decision.remaining)));
    response.setHeader('X-RateLimit-Reset', String(Math.ceil(decision.resetAtMs / 1000)));
    if (!decision.allowed) {
      const retryAfterSeconds = Math.max(1, Math.ceil(decision.retryAfterMs / 1000));
      response.setHeader('Retry-After', String(retryAfterSeconds));
    }
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const options = this.reflector.getAllAndOverride<RateLimitOptions>(RATE_LIMIT_KEY, [
      context.getHandler(),
      context.getClass(),
    ]) || { limit: 15, windowSeconds: 60, scope: 'ip' };

    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();

    const key = this.buildRateLimitKey(request, options);
    const windowMs = Math.max(1000, options.windowSeconds * 1000);
    const now = Date.now();
    const isStrictEnv = isProductionOrStaging(process.env.NODE_ENV);

    let decision: RateLimitDecision;
    const redisClient = this.getRedisClient();

    if (redisClient) {
      try {
        decision = await this.evaluateRedisWindow(redisClient, key, options.limit, windowMs, now);
      } catch {
        if (isStrictEnv) {
          this.logger.error(
            'Rate limiting backend unavailable in strict environment; rejecting request fail-closed.',
          );
          throw new HttpException(
            {
              code: 'RATE_LIMIT_BACKEND_UNAVAILABLE',
              message: 'Service temporarily unavailable. Please try again shortly.',
            },
            HttpStatus.SERVICE_UNAVAILABLE,
          );
        }

        if (!RateLimiterGuard.fallbackWarned) {
          RateLimiterGuard.fallbackWarned = true;
          this.logger.warn(
            'Redis unavailable for rate limiting in development/test; using bounded in-memory sliding-window fallback.',
          );
        }
        decision = this.evaluateDevMemoryWindow(key, options.limit, windowMs, now);
      }
    } else if (isStrictEnv) {
      this.logger.error('Redis client not initialized for rate limiting in strict environment.');
      throw new HttpException(
        {
          code: 'RATE_LIMIT_BACKEND_UNAVAILABLE',
          message: 'Service temporarily unavailable. Please try again shortly.',
        },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    } else {
      decision = this.evaluateDevMemoryWindow(key, options.limit, windowMs, now);
    }

    this.applyRateLimitHeaders(response, options.limit, decision);

    if (!decision.allowed) {
      const waitSeconds = Math.max(1, Math.ceil(decision.retryAfterMs / 1000));
      throw new HttpException(
        {
          code: 'TOO_MANY_REQUESTS',
          message: `Too many requests. Please try again in ${waitSeconds} seconds.`,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    return true;
  }

  async onModuleDestroy(): Promise<void> {
    await RateLimiterGuard.shutdownSharedRedis();
  }

  static reset(): void {
    RateLimiterGuard.devMemoryStore.clear();
    RateLimiterGuard.fallbackWarned = false;
  }

  static async shutdownSharedRedis(): Promise<void> {
    if (RateLimiterGuard.sharedRedisClient) {
      const client = RateLimiterGuard.sharedRedisClient;
      RateLimiterGuard.sharedRedisClient = null;
      try {
        await client.quit();
      } catch {
        client.disconnect();
      }
    }
  }
}

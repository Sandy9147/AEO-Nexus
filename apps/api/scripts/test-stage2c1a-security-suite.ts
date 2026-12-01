import 'reflect-metadata';
import assert from 'assert';
import { Module } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { ArgumentsHost, ExecutionContext, ForbiddenException, HttpException, Logger } from '@nestjs/common';
import { ZodError } from 'zod';
import Redis from 'ioredis';
import { signJwtHmacSha256 } from '@aeo-nexus/auth';
import { ApiConfigSchema, parseTrustProxySetting } from '@aeo-nexus/config';
import { WorkspaceRole } from '@aeo-nexus/permissions';
import {
  UpdateAiWorkspaceConfigSchema,
  SendAiMessageSchema,
  CreateProjectSchema,
  LoginRequestSchema,
  CreateResearchProjectSchema,
} from '@aeo-nexus/contracts';
import {
  RateLimiterGuard,
  RATE_LIMIT_KEY,
  RATE_LIMIT_REDIS_CLIENT,
  RateLimitOptions,
  SLIDING_WINDOW_LUA_SCRIPT,
} from '../src/auth/guards/rate-limiter.guard';
import { JwtAuthGuard } from '../src/auth/guards/jwt-auth.guard';
import { WorkspaceMembershipGuard, normalizeWorkspaceRole } from '../src/auth/guards/workspace.guard';
import {
  WorkspaceRoleGuard,
} from '../src/auth/guards/workspace-role.guard';
import { ZodValidationPipe } from '../src/common/pipes/zod-validation.pipe';
import { ApiExceptionFilter } from '../src/common/filters/api-exception.filter';
import { GeminiAiProvider } from '../src/ai/providers/gemini.provider';
import { AiController } from '../src/ai/ai.controller';
import { AiProviderRegistry } from '../src/ai/providers/provider.registry';
import { AiUsageService } from '../src/ai/usage/usage.service';
import { AiTemplatesService } from '../src/ai/prompts/templates.service';
import { AiToolRegistryService } from '../src/ai/tools/tool-registry.service';
import { AiApprovalsService } from '../src/ai/approvals/approvals.service';
import { AiConversationsService } from '../src/ai/conversations/conversations.service';
import { AgentOrchestratorService } from '../src/ai/orchestration/agent-orchestrator.service';
import { PrismaService } from '../src/prisma/prisma.service';
import { WorkspacesService } from '../src/workspaces/workspaces.service';
import { AssetsController } from '../src/assets/assets.controller';
import { AssetsService } from '../src/assets/assets.service';
import { ProjectsController } from '../src/projects/projects.controller';
import { DiscoverController } from '../src/discover/discover.controller';
import { DiscoverService } from '../src/discover/discover.service';
import { PlanController } from '../src/plan/plan.controller';
import { WebsiteController } from '../src/build/website.controller';
import { BusinessController } from '../src/business/business.controller';
import { WorkspacesController } from '../src/workspaces/workspaces.controller';
import { KnowledgeController } from '../src/knowledge/knowledge.controller';

let passed = 0;
let failed = 0;

async function test(name: string, fn: () => Promise<void> | void): Promise<void> {
  try {
    await fn();
    passed++;
    console.log(`  ✓ PASS: ${name}`);
  } catch (err) {
    failed++;
    console.error(`  ✗ FAIL: ${name} -> ${err instanceof Error ? err.message : String(err)}`);
  }
}

/**
 * Deterministic atomic Redis evaluator implementing the exact SLIDING_WINDOW_LUA_SCRIPT semantics
 * for offline unit verification (separate from live Redis integration probe).
 */
class MockAtomicRedis {
  public readonly zsets = new Map<string, Array<{ score: number; member: string }>>();
  public readonly capturedKeys: string[] = [];
  public failWithError: Error | null = null;

  async eval(script: string, _numkeys: number, ...args: Array<string | number>): Promise<number[]> {
    if (this.failWithError) {
      throw this.failWithError;
    }
    assert.strictEqual(script, SLIDING_WINDOW_LUA_SCRIPT, 'Expected canonical SLIDING_WINDOW_LUA_SCRIPT');
    const key = String(args[0]);
    const now = Number(args[1]);
    const windowMs = Number(args[2]);
    const limit = Number(args[3]);
    const member = String(args[4]);

    this.capturedKeys.push(key);
    const windowStart = now - windowMs;
    const entries = (this.zsets.get(key) || []).filter((e) => e.score > windowStart);

    if (entries.length >= limit) {
      const oldest = entries[0]?.score ?? now;
      const resetAt = Math.floor(oldest + windowMs);
      const retryAfterMs = Math.max(1, resetAt - now);
      this.zsets.set(key, entries);
      return [0, entries.length, 0, resetAt, retryAfterMs];
    }

    entries.push({ score: now, member });
    this.zsets.set(key, entries);
    const oldest = entries[0]?.score ?? now;
    const resetAt = Math.floor(oldest + windowMs);
    return [1, entries.length, Math.max(0, limit - entries.length), resetAt, 0];
  }
}

function createMockHttpContext(params: {
  method?: string;
  path?: string;
  ip?: string;
  headers?: Record<string, string>;
  body?: Record<string, unknown>;
  routeParams?: Record<string, string>;
  query?: Record<string, string>;
  user?: { id: string; email?: string };
  workspaceContext?: { workspaceId: string; role: WorkspaceRole; rawRole?: string; isOwner?: boolean };
  handler?: Function;
  controllerClass?: Function;
}) {
  const responseHeaders: Record<string, string> = {};
  const request: any = {
    method: params.method || 'POST',
    path: params.path || '/auth/login',
    baseUrl: '',
    route: { path: params.path || '/auth/login' },
    ip: params.ip || '198.51.100.10',
    socket: { remoteAddress: params.ip || '198.51.100.10' },
    headers: params.headers || {},
    body: params.body || {},
    params: params.routeParams || {},
    query: params.query || {},
    user: params.user,
    workspaceContext: params.workspaceContext,
  };
  const response: any = {
    statusCode: 200,
    jsonPayload: null as any,
    setHeader(name: string, val: string) {
      responseHeaders[name.toLowerCase()] = val;
    },
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.jsonPayload = payload;
      return this;
    },
  };

  const context = {
    switchToHttp: () => ({
      getRequest: () => request,
      getResponse: () => response,
    }),
    getHandler: () => params.handler || (() => {}),
    getClass: () => params.controllerClass || class DummyController {},
  } as unknown as ExecutionContext;

  return { context, request, response, responseHeaders };
}

async function run() {
  console.log('========================================================================');
  console.log('  AEO Nexus — Stage 2C.1A Security, RBAC, Validation & Rate-Limit Suite');
  console.log('========================================================================\n');

  // ---------------------------------------------------------------------------
  // SUITE 1: Distributed Rate Limiting & Proxy Trust
  // ---------------------------------------------------------------------------
  console.log('--- Suite 1: Distributed Sliding-Window Rate Limiting & Proxy Trust ---');

  await test('1.1 TRUST_PROXY validation accepts safe values and rejects invalid values', () => {
    assert.strictEqual(parseTrustProxySetting('false'), false);
    assert.strictEqual(parseTrustProxySetting('true'), true);
    assert.strictEqual(parseTrustProxySetting('1'), 1);
    assert.strictEqual(parseTrustProxySetting('loopback'), 'loopback');

    const baseEnv = {
      DATABASE_URL: 'postgresql://user:pass@host/db',
      JWT_SECRET: 'a_very_secure_test_jwt_secret_at_least_32_chars_long',
    };
    assert.strictEqual(ApiConfigSchema.safeParse({ ...baseEnv, TRUST_PROXY: '1' }).success, true);
    assert.strictEqual(ApiConfigSchema.safeParse({ ...baseEnv, TRUST_PROXY: 'false' }).success, true);
    assert.strictEqual(ApiConfigSchema.safeParse({ ...baseEnv, TRUST_PROXY: '99' }).success, false);
    assert.strictEqual(ApiConfigSchema.safeParse({ ...baseEnv, TRUST_PROXY: 'invalid' }).success, false);
  });

  await test('1.2 Concurrent requests enforce exact limit (5 allowed, 15 rejected with HTTP 429) + headers', async () => {
    const mockRedis = new MockAtomicRedis();
    const reflector = {
      getAllAndOverride: (): RateLimitOptions => ({ limit: 5, windowSeconds: 60, scope: 'ip' }),
    } as unknown as Reflector;
    const guard = new RateLimiterGuard(reflector, mockRedis);

    const outcomes = await Promise.all(
      Array.from({ length: 20 }, async () => {
        const { context, responseHeaders } = createMockHttpContext({
          path: '/auth/login',
          ip: '203.0.113.42',
          body: { email: 'user@example.com' },
        });
        try {
          const ok = await guard.canActivate(context);
          return { ok, status: 200, headers: responseHeaders };
        } catch (err) {
          assert(err instanceof HttpException);
          return { ok: false, status: err.getStatus(), headers: responseHeaders };
        }
      }),
    );

    const allowed = outcomes.filter((o) => o.ok);
    const rejected = outcomes.filter((o) => !o.ok);
    assert.strictEqual(allowed.length, 5, `Expected 5 allowed, got ${allowed.length}`);
    assert.strictEqual(rejected.length, 15, `Expected 15 rejected, got ${rejected.length}`);
    for (const r of rejected) {
      assert.strictEqual(r.status, 429);
      assert.strictEqual(r.headers['x-ratelimit-limit'], '5');
      assert.strictEqual(r.headers['x-ratelimit-remaining'], '0');
      assert(Number(r.headers['retry-after']) >= 1, 'Retry-After must be >= 1');
      assert(Number(r.headers['x-ratelimit-reset']) > Math.floor(Date.now() / 1000) - 5);
    }
  });

  await test('1.3 Redis keys hash IP/email (no raw IP or email leakage) and ignore spoofed X-Forwarded-For', async () => {
    const mockRedis = new MockAtomicRedis();
    const reflector = {
      getAllAndOverride: (): RateLimitOptions => ({ limit: 2, windowSeconds: 60, scope: 'ip' }),
    } as unknown as Reflector;
    const guard = new RateLimiterGuard(reflector, mockRedis);

    // Send 3 requests from SAME request.ip but with 3 DIFFERENT spoofed X-Forwarded-For headers
    for (let i = 0; i < 2; i++) {
      const { context } = createMockHttpContext({
        path: '/auth/login',
        ip: '203.0.113.99',
        headers: { 'x-forwarded-for': `10.0.0.${i + 1}` },
        body: { email: 'sensitive-user@example.com' },
      });
      await guard.canActivate(context);
    }

    let blocked = false;
    try {
      const { context } = createMockHttpContext({
        path: '/auth/login',
        ip: '203.0.113.99',
        headers: { 'x-forwarded-for': '10.0.0.99' },
        body: { email: 'sensitive-user@example.com' },
      });
      await guard.canActivate(context);
    } catch (err) {
      assert(err instanceof HttpException && err.getStatus() === 429);
      blocked = true;
    }
    assert.strictEqual(blocked, true, 'Spoofed X-Forwarded-For must NOT bypass rate limit');

    for (const key of mockRedis.capturedKeys) {
      assert(!key.includes('203.0.113.99'), `Raw IP leaked into Redis key: ${key}`);
      assert(!key.includes('sensitive-user@example.com'), `Raw email leaked into Redis key: ${key}`);
    }
  });

  await test('1.4 Workspace AI rate limits are strictly isolated per tenant and user (no cross-tenant leakage)', async () => {
    const mockRedis = new MockAtomicRedis();
    const reflector = {
      getAllAndOverride: (): RateLimitOptions => ({ limit: 2, windowSeconds: 60, scope: 'workspace_user' }),
    } as unknown as Reflector;
    const guard = new RateLimiterGuard(reflector, mockRedis);

    // Exhaust Workspace A / User 1
    for (let i = 0; i < 2; i++) {
      const { context } = createMockHttpContext({
        path: '/workspaces/:workspaceId/ai/conversations/:conversationId/messages',
        routeParams: { workspaceId: 'ws-alpha' },
        user: { id: 'user-1' },
        workspaceContext: { workspaceId: 'ws-alpha', role: WorkspaceRole.EDITOR },
      });
      await guard.canActivate(context);
    }

    // 3rd request for Workspace A / User 1 -> 429
    let wsABlocked = false;
    try {
      const { context } = createMockHttpContext({
        path: '/workspaces/:workspaceId/ai/conversations/:conversationId/messages',
        routeParams: { workspaceId: 'ws-alpha' },
        user: { id: 'user-1' },
        workspaceContext: { workspaceId: 'ws-alpha', role: WorkspaceRole.EDITOR },
      });
      await guard.canActivate(context);
    } catch (err) {
      assert(err instanceof HttpException && err.getStatus() === 429);
      wsABlocked = true;
    }
    assert.strictEqual(wsABlocked, true);

    // Workspace B / User 1 MUST still be allowed with full quota
    const wsBCtx = createMockHttpContext({
      path: '/workspaces/:workspaceId/ai/conversations/:conversationId/messages',
      routeParams: { workspaceId: 'ws-beta' },
      user: { id: 'user-1' },
      workspaceContext: { workspaceId: 'ws-beta', role: WorkspaceRole.EDITOR },
    });
    assert.strictEqual(await guard.canActivate(wsBCtx.context), true);
    assert.strictEqual(wsBCtx.responseHeaders['x-ratelimit-remaining'], '1');
  });

  await test('1.5 Redis failure fails CLOSED (HTTP 503) in production and staging', async () => {
    const prevEnv = process.env.NODE_ENV;
    const mockRedis = new MockAtomicRedis();
    mockRedis.failWithError = new Error('ECONNREFUSED');
    const reflector = {
      getAllAndOverride: (): RateLimitOptions => ({ limit: 5, windowSeconds: 60, scope: 'ip' }),
    } as unknown as Reflector;
    const guard = new RateLimiterGuard(reflector, mockRedis);

    try {
      for (const env of ['production', 'staging']) {
        process.env.NODE_ENV = env;
        const { context } = createMockHttpContext({ path: '/auth/login' });
        let status = 0;
        try {
          await guard.canActivate(context);
        } catch (err) {
          assert(err instanceof HttpException);
          status = err.getStatus();
        }
        assert.strictEqual(status, 503, `Expected fail-closed HTTP 503 in ${env}, got ${status}`);
      }
    } finally {
      process.env.NODE_ENV = prevEnv;
    }
  });

  await test('1.6 Redis failure in development/test uses bounded sliding-window fallback and enforces 429', async () => {
    const prevEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'test';
    RateLimiterGuard.reset();

    const mockRedis = new MockAtomicRedis();
    mockRedis.failWithError = new Error('ECONNREFUSED');
    const reflector = {
      getAllAndOverride: (): RateLimitOptions => ({ limit: 2, windowSeconds: 60, scope: 'ip' }),
    } as unknown as Reflector;
    const guard = new RateLimiterGuard(reflector, mockRedis);

    try {
      for (let i = 0; i < 2; i++) {
        const { context } = createMockHttpContext({ path: '/auth/register', ip: '192.0.2.55' });
        assert.strictEqual(await guard.canActivate(context), true);
      }
      const { context, responseHeaders } = createMockHttpContext({ path: '/auth/register', ip: '192.0.2.55' });
      let status = 0;
      try {
        await guard.canActivate(context);
      } catch (err) {
        assert(err instanceof HttpException);
        status = err.getStatus();
      }
      assert.strictEqual(status, 429);
      assert.strictEqual(responseHeaders['x-ratelimit-remaining'], '0');
      assert(Number(responseHeaders['retry-after']) >= 1);
    } finally {
      RateLimiterGuard.reset();
      process.env.NODE_ENV = prevEnv;
    }
  });

  // Optional live Redis probe (only runs if a local Redis daemon is actually listening)
  let liveRedisTested = false;
  const probeClient = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    connectTimeout: 800,
    enableOfflineQueue: false,
    retryStrategy: () => null,
  });
  probeClient.on('error', () => {});
  try {
    await probeClient.connect();
    const pong = await probeClient.ping();
    if (pong === 'PONG') {
      await test('1.7 [LIVE REDIS] Atomic Lua script enforces exact limit against real Redis server', async () => {
        const testPrefix = `stage2c1a-live-${Date.now()}`;
        const reflector = {
          getAllAndOverride: (): RateLimitOptions => ({
            limit: 5,
            windowSeconds: 60,
            scope: 'workspace_user',
            keyPrefix: testPrefix,
          }),
        } as unknown as Reflector;
        const guard = new RateLimiterGuard(reflector, probeClient);
        const results = await Promise.all(
          Array.from({ length: 15 }, async () => {
            const { context } = createMockHttpContext({
              routeParams: { workspaceId: 'ws-live-test' },
              user: { id: 'u-live-test' },
              workspaceContext: { workspaceId: 'ws-live-test', role: WorkspaceRole.EDITOR },
            });
            try {
              return await guard.canActivate(context);
            } catch (err) {
              assert(err instanceof HttpException && err.getStatus() === 429);
              return false;
            }
          }),
        );
        assert.strictEqual(results.filter(Boolean).length, 5);
        assert.strictEqual(results.filter((r) => !r).length, 10);
      });
      liveRedisTested = true;
    }
    await probeClient.quit();
  } catch {
    console.log('  [INFO] Live Redis server not reachable locally; live Redis integration test skipped (not claimed).');
  } finally {
    probeClient.disconnect();
  }

  // ---------------------------------------------------------------------------
  // SUITE 2: Workspace RBAC & Cross-Workspace Isolation
  // ---------------------------------------------------------------------------
  console.log('\n--- Suite 2: Workspace RBAC & Cross-Workspace Isolation ---');

  await test('2.1 WorkspaceMembershipGuard rejects x-workspace-id header mismatch against route workspaceId', async () => {
    const mockPrisma: any = {
      workspaceMember: {
        findUnique: async () => ({
          workspaceId: 'ws-attacker',
          userId: 'u-1',
          role: 'WORKSPACE_OWNER',
          isActive: true,
          workspace: { isActive: true },
        }),
      },
    };
    const guard = new WorkspaceMembershipGuard(mockPrisma);
    const { context } = createMockHttpContext({
      routeParams: { workspaceId: 'ws-victim' },
      headers: { 'x-workspace-id': 'ws-attacker' },
      user: { id: 'u-1' },
    });

    let rejected = false;
    try {
      await guard.canActivate(context);
    } catch (err) {
      assert(err instanceof ForbiddenException);
      rejected = true;
    }
    assert.strictEqual(rejected, true, 'Header/route workspace ID mismatch must be rejected with 403');
  });

  await test('2.2 Cross-workspace access denied when user is not a member of target workspace', async () => {
    const mockPrisma: any = {
      workspaceMember: {
        findUnique: async ({ where }: any) => {
          if (where.workspaceId_userId.workspaceId === 'ws-A' && where.workspaceId_userId.userId === 'user-A') {
            return { workspaceId: 'ws-A', userId: 'user-A', role: 'WORKSPACE_OWNER', isActive: true, workspace: { isActive: true } };
          }
          return null;
        },
      },
    };
    const guard = new WorkspaceMembershipGuard(mockPrisma);
    const { context } = createMockHttpContext({
      routeParams: { workspaceId: 'ws-B' },
      user: { id: 'user-A' },
    });

    let denied = false;
    try {
      await guard.canActivate(context);
    } catch (err) {
      assert(err instanceof ForbiddenException);
      denied = true;
    }
    assert.strictEqual(denied, true);
  });

  await test('2.3 Role normalization maps legacy Prisma roles accurately without inventing new roles', () => {
    assert.strictEqual(normalizeWorkspaceRole('WORKSPACE_OWNER'), WorkspaceRole.WORKSPACE_OWNER);
    assert.strictEqual(normalizeWorkspaceRole('WORKSPACE_ADMIN'), WorkspaceRole.WORKSPACE_ADMIN);
    assert.strictEqual(normalizeWorkspaceRole('WORKSPACE_MANAGER'), WorkspaceRole.WORKSPACE_MANAGER);
    assert.strictEqual(normalizeWorkspaceRole('AGENCY_MANAGER'), WorkspaceRole.WORKSPACE_MANAGER);
    assert.strictEqual(normalizeWorkspaceRole('EDITOR'), WorkspaceRole.EDITOR);
    assert.strictEqual(normalizeWorkspaceRole('WORKSPACE_MEMBER'), WorkspaceRole.EDITOR);
    assert.strictEqual(normalizeWorkspaceRole('VIEWER'), WorkspaceRole.VIEWER);
    assert.strictEqual(normalizeWorkspaceRole('WORKSPACE_VIEWER'), WorkspaceRole.VIEWER);
  });

  const realReflector = new Reflector();
  const roleGuard = new WorkspaceRoleGuard(realReflector);

  function checkRoleOnEndpoint(
    controllerClass: any,
    methodName: string,
    role: string,
  ): boolean {
    const handler = controllerClass.prototype[methodName];
    assert(typeof handler === 'function', `Handler ${controllerClass.name}.${methodName} not found`);
    const { context } = createMockHttpContext({
      handler,
      controllerClass,
      user: { id: 'u-test' },
      workspaceContext: {
        workspaceId: 'ws-1',
        role: normalizeWorkspaceRole(role),
        rawRole: role,
      },
    });
    try {
      return roleGuard.canActivate(context);
    } catch (err) {
      if (err instanceof ForbiddenException) return false;
      throw err;
    }
  }

  await test('2.4 VIEWER and WORKSPACE_VIEWER are denied ALL write operations across AI, Projects, Assets, Knowledge, Discover, Plan, Build, Business', () => {
    const writeEndpoints: Array<[any, string]> = [
      [AiController, 'updateConfig'],
      [AiController, 'createConversation'],
      [AiController, 'sendMessage'],
      [AiController, 'reviewApproval'],
      [AssetsController, 'getStorageStatus'],
      [AssetsController, 'createFolder'],
      [AssetsController, 'requestUploadUrl'],
      [AssetsController, 'deleteAsset'],
      [ProjectsController, 'createProject'],
      [ProjectsController, 'deleteProject'],
      [ProjectsController, 'createTask'],
      [KnowledgeController, 'createDocument'],
      [KnowledgeController, 'deleteDocument'],
      [DiscoverController, 'createResearch'],
      [DiscoverController, 'deleteResearch'],
      [PlanController, 'createPlan'],
      [PlanController, 'approvePlan'],
      [PlanController, 'deletePlan'],
      [WebsiteController, 'createWebsite'],
      [WebsiteController, 'publishWebsite'],
      [WebsiteController, 'deleteWebsite'],
      [BusinessController, 'saveBusinessProfile'],
      [BusinessController, 'updatePreferences'],
      [WorkspacesController, 'updateWorkspace'],
      [WorkspacesController, 'removeMember'],
    ];

    for (const viewerRole of ['VIEWER', 'WORKSPACE_VIEWER']) {
      for (const [ctrl, method] of writeEndpoints) {
        assert.strictEqual(
          checkRoleOnEndpoint(ctrl, method, viewerRole),
          false,
          `${viewerRole} must be denied ${ctrl.name}.${method}`,
        );
      }
      // Verify READ endpoints remain accessible to VIEWER
      assert.strictEqual(checkRoleOnEndpoint(ProjectsController, 'listProjects', viewerRole), true);
      assert.strictEqual(checkRoleOnEndpoint(AiController, 'getProviders', viewerRole), true);
      assert.strictEqual(checkRoleOnEndpoint(DiscoverController, 'listResearch', viewerRole), true);
    }
  });

  await test('2.5 MEMBER/EDITOR can perform collaborative writes but CANNOT change OWNER/ADMIN config or destructive ops', () => {
    for (const memberRole of ['EDITOR', 'WORKSPACE_MEMBER']) {
      // Allowed collaborative writes
      assert.strictEqual(checkRoleOnEndpoint(AiController, 'createConversation', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(AiController, 'sendMessage', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(ProjectsController, 'createProject', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(ProjectsController, 'createTask', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(AssetsController, 'createFolder', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(DiscoverController, 'createResearch', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(PlanController, 'createPlan', memberRole), true);
      assert.strictEqual(checkRoleOnEndpoint(WebsiteController, 'createWebsite', memberRole), true);

      // Denied OWNER/ADMIN-only & MANAGER-only operations
      assert.strictEqual(checkRoleOnEndpoint(AiController, 'updateConfig', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(AiController, 'reviewApproval', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(AssetsController, 'getStorageStatus', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(AssetsController, 'deleteAsset', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(ProjectsController, 'deleteProject', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(ProjectsController, 'archiveProject', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(WebsiteController, 'publishWebsite', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(WebsiteController, 'deleteWebsite', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(BusinessController, 'saveBusinessProfile', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(WorkspacesController, 'updateWorkspace', memberRole), false);
      assert.strictEqual(checkRoleOnEndpoint(WorkspacesController, 'updateMemberRole', memberRole), false);
    }
  });

  await test('2.6 OWNER and ADMIN retain access to all sensitive configuration and destructive endpoints', () => {
    const adminEndpoints: Array<[any, string]> = [
      [AiController, 'updateConfig'],
      [AiController, 'reviewApproval'],
      [AssetsController, 'getStorageStatus'],
      [AssetsController, 'deleteAsset'],
      [ProjectsController, 'deleteProject'],
      [DiscoverController, 'deleteResearch'],
      [PlanController, 'approvePlan'],
      [PlanController, 'deletePlan'],
      [WebsiteController, 'publishWebsite'],
      [WebsiteController, 'deleteWebsite'],
      [BusinessController, 'saveBusinessProfile'],
      [WorkspacesController, 'updateWorkspace'],
      [WorkspacesController, 'removeMember'],
    ];

    for (const adminRole of ['WORKSPACE_OWNER', 'WORKSPACE_ADMIN']) {
      for (const [ctrl, method] of adminEndpoints) {
        assert.strictEqual(
          checkRoleOnEndpoint(ctrl, method, adminRole),
          true,
          `${adminRole} must be allowed on ${ctrl.name}.${method}`,
        );
      }
    }
  });

  await test('2.7 AI endpoints declare distributed workspace_user RateLimit metadata', () => {
    const classMeta = realReflector.get<RateLimitOptions>(RATE_LIMIT_KEY, AiController);
    const sendMsgMeta = realReflector.get<RateLimitOptions>(RATE_LIMIT_KEY, AiController.prototype.sendMessage);
    const configMeta = realReflector.get<RateLimitOptions>(RATE_LIMIT_KEY, AiController.prototype.updateConfig);
    assert.strictEqual(classMeta?.scope, 'workspace_user');
    assert.strictEqual(sendMsgMeta?.scope, 'workspace_user');
    assert.strictEqual(sendMsgMeta?.limit, 30);
    assert.strictEqual(configMeta?.scope, 'workspace_user');
    assert.strictEqual(configMeta?.limit, 20);
  });

  // ---------------------------------------------------------------------------
  // SUITE 3: Request Validation & Structured HTTP 400 Exception Filter
  // ---------------------------------------------------------------------------
  console.log('\n--- Suite 3: Zod Request Validation & Sanitized Exception Filter ---');

  await test('3.1 ZodValidationPipe rejects invalid payloads with structured HTTP 400 and allows valid payloads', () => {
    const aiConfigPipe = new ZodValidationPipe(UpdateAiWorkspaceConfigSchema);
    const valid = aiConfigPipe.transform({ monthlyCostBudget: 100, monthlyTokenBudget: 500000 });
    assert.strictEqual(valid.monthlyCostBudget, 100);

    let thrown: any = null;
    try {
      aiConfigPipe.transform({ monthlyCostBudget: -50, monthlyTokenBudget: 10 });
    } catch (err) {
      thrown = err;
    }
    assert(thrown instanceof HttpException && thrown.getStatus() === 400);
    const res = thrown.getResponse() as any;
    assert.strictEqual(res.code, 'VALIDATION_ERROR');
    assert(Array.isArray(res.details) && res.details.length >= 2);

    const msgPipe = new ZodValidationPipe(SendAiMessageSchema);
    assert.throws(() => msgPipe.transform({ content: '' }), HttpException);

    const projectPipe = new ZodValidationPipe(CreateProjectSchema);
    assert.throws(() => projectPipe.transform({ name: '' }), HttpException);

    const loginPipe = new ZodValidationPipe(LoginRequestSchema);
    assert.throws(() => loginPipe.transform({ email: 'not-an-email', password: '' }), HttpException);
  });

  await test('3.2 ApiExceptionFilter maps raw ZodError to structured HTTP 400 without leaking internals', () => {
    const filter = new ApiExceptionFilter();
    const { response } = createMockHttpContext({});
    const host = {
      switchToHttp: () => ({ getResponse: () => response }),
    } as unknown as ArgumentsHost;

    let zodErr: ZodError | null = null;
    try {
      CreateResearchProjectSchema.parse({ title: '', topic: '' });
    } catch (e) {
      zodErr = e as ZodError;
    }
    assert(zodErr instanceof ZodError);

    filter.catch(zodErr, host);
    assert.strictEqual(response.statusCode, 400);
    assert.strictEqual(response.jsonPayload.success, false);
    assert.strictEqual(response.jsonPayload.error.code, 'VALIDATION_ERROR');
    assert(Array.isArray(response.jsonPayload.error.details) && response.jsonPayload.error.details.length > 0);
    assert(!JSON.stringify(response.jsonPayload).includes('stack'));
  });

  await test('3.3 ApiExceptionFilter masks unexpected internal errors as generic HTTP 500 (no stack/secret leakage)', () => {
    const filter = new ApiExceptionFilter();
    const { response } = createMockHttpContext({});
    const host = {
      switchToHttp: () => ({ getResponse: () => response }),
    } as unknown as ArgumentsHost;

    const sensitiveErr = new Error('PrismaClientKnownRequestError: password=SUPER_SECRET_DB_PASS at /internal/file.ts:42');
    filter.catch(sensitiveErr, host);
    assert.strictEqual(response.statusCode, 500);
    assert.strictEqual(response.jsonPayload.message, 'Internal server error');
    assert.strictEqual(response.jsonPayload.error.code, 'INTERNAL_SERVER_ERROR');
    const serialized = JSON.stringify(response.jsonPayload);
    assert(!serialized.includes('SUPER_SECRET_DB_PASS'), 'Internal secret leaked in 500 response');
    assert(!serialized.includes('PrismaClient'), 'Internal implementation details leaked in 500 response');
  });

  // ---------------------------------------------------------------------------
  // SUITE 4: Gemini API-Key Transmission Security
  // ---------------------------------------------------------------------------
  console.log('\n--- Suite 4: Gemini API-Key Header Security ---');

  await test('4.1 GeminiAiProvider sends API key in x-goog-api-key header and NEVER in URL', async () => {
    const prevKey = process.env.GEMINI_API_KEY;
    const origFetch = globalThis.fetch;
    const secretKey = 'AIzaSy_TEST_GEMINI_KEY_SHOULD_ONLY_BE_IN_HEADER_99999';
    process.env.GEMINI_API_KEY = secretKey;

    let capturedUrl = '';
    let capturedHeaders: Record<string, string> = {};

    (globalThis as any).fetch = async (url: string, init?: RequestInit) => {
      capturedUrl = String(url);
      capturedHeaders = (init?.headers || {}) as Record<string, string>;
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        json: async () => ({
          candidates: [{ content: { parts: [{ text: 'Hello secure Gemini' }] } }],
          usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 4, totalTokenCount: 9 },
        }),
      };
    };

    try {
      const provider = new GeminiAiProvider();
      const result = await provider.generateCompletion({
        workspaceId: 'ws-test',
        model: 'gemini-1.5-flash',
        messages: [{ role: 'user', content: 'ping' }],
      });

      assert.strictEqual(result.content, 'Hello secure Gemini');
      assert.strictEqual(
        capturedUrl,
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
      );
      assert(!capturedUrl.includes('key='), 'API key query parameter must NOT appear in URL');
      assert(!capturedUrl.includes(secretKey), 'Raw Gemini API key must NOT appear in URL');
      assert.strictEqual(capturedHeaders['x-goog-api-key'], secretKey);
    } finally {
      globalThis.fetch = origFetch;
      if (prevKey === undefined) delete process.env.GEMINI_API_KEY;
      else process.env.GEMINI_API_KEY = prevKey;
    }
  });

  await test('4.2 GeminiAiProvider redacts API key from error logs and thrown exceptions', async () => {
    const prevKey = process.env.GEMINI_API_KEY;
    const origFetch = globalThis.fetch;
    const origLoggerError = Logger.prototype.error;
    const secretKey = 'AIzaSy_TEST_GEMINI_KEY_REDACTION_CHECK_88888';
    process.env.GEMINI_API_KEY = secretKey;

    const loggedMessages: string[] = [];
    Logger.prototype.error = function (msg: unknown) {
      loggedMessages.push(String(msg));
    } as any;

    (globalThis as any).fetch = async () => ({
      ok: false,
      status: 403,
      statusText: `Forbidden for key ${secretKey}`,
      text: async () => `Upstream error echoing ${secretKey}`,
    });

    try {
      const provider = new GeminiAiProvider();
      let thrownMsg = '';
      try {
        await provider.generateCompletion({
          workspaceId: 'ws-test',
          model: 'gemini-1.5-flash',
          messages: [{ role: 'user', content: 'ping' }],
        });
      } catch (err) {
        thrownMsg = err instanceof Error ? err.message : String(err);
      }

      assert(thrownMsg.length > 0, 'Expected Gemini error to be thrown');
      assert(!thrownMsg.includes(secretKey), `Thrown error exposed Gemini API key: ${thrownMsg}`);
      for (const line of loggedMessages) {
        assert(!line.includes(secretKey), `Logged output exposed Gemini API key: ${line}`);
      }
      assert(
        loggedMessages.some((l) => l.includes('[REDACTED]')),
        'Expected redacted placeholder in sanitized error log',
      );
    } finally {
      Logger.prototype.error = origLoggerError;
      globalThis.fetch = origFetch;
      if (prevKey === undefined) delete process.env.GEMINI_API_KEY;
      else process.env.GEMINI_API_KEY = prevKey;
    }
  });

  // ---------------------------------------------------------------------------
  // SUITE 5: End-to-End In-Process NestJS HTTP Pipeline Integration
  // ---------------------------------------------------------------------------
  console.log('\n--- Suite 5: NestJS HTTP Pipeline Integration (RBAC + Validation + Rate Limit Headers) ---');

  const prevJwtSecret = process.env.JWT_SECRET;
  const testJwtSecret = 'stage2c1a_http_test_jwt_secret_minimum_32_characters_long';
  process.env.JWT_SECRET = testJwtSecret;

  const memberships: Record<string, { role: string }> = {
    'ws-1:u-owner': { role: 'WORKSPACE_OWNER' },
    'ws-1:u-admin': { role: 'WORKSPACE_ADMIN' },
    'ws-1:u-member': { role: 'WORKSPACE_MEMBER' },
    'ws-1:u-viewer': { role: 'VIEWER' },
    'ws-attacker:u-member': { role: 'WORKSPACE_OWNER' },
  };

  const httpMockRedis = new MockAtomicRedis();

  const mockPrismaService: any = {
    workspaceMember: {
      findUnique: async ({ where }: any) => {
        const key = `${where.workspaceId_userId.workspaceId}:${where.workspaceId_userId.userId}`;
        const m = memberships[key];
        if (!m) return null;
        return {
          workspaceId: where.workspaceId_userId.workspaceId,
          userId: where.workspaceId_userId.userId,
          role: m.role,
          isActive: true,
          workspace: { isActive: true },
        };
      },
    },
    aIWorkspaceConfig: {
      upsert: async ({ where, update }: any) => ({
        id: 'cfg-1',
        workspaceId: where.workspaceId,
        defaultProvider: update.defaultProvider || 'mock',
        defaultModel: update.defaultModel || 'mock-agent-fast',
        monthlyTokenBudget: update.monthlyTokenBudget || 1000000,
        monthlyCostBudget: update.monthlyCostBudget || 50,
        requireApprovalForSensitive: update.requireApprovalForSensitive ?? true,
        customSystemInstructions: update.customSystemInstructions ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
    },
  };

  @Module({
    controllers: [AiController, AssetsController, DiscoverController],
    providers: [
      JwtAuthGuard,
      WorkspaceMembershipGuard,
      WorkspaceRoleGuard,
      RateLimiterGuard,
      { provide: RATE_LIMIT_REDIS_CLIENT, useValue: httpMockRedis },
      { provide: PrismaService, useValue: mockPrismaService },
      {
        provide: WorkspacesService,
        useValue: {
          verifyMembership: async (workspaceId: string, userId: string) => {
            const m = memberships[`${workspaceId}:${userId}`];
            if (!m) throw new ForbiddenException('Not a member');
            return m.role;
          },
        },
      },
      { provide: AiProviderRegistry, useValue: { getProviderStatus: () => [] } },
      { provide: AiUsageService, useValue: { getUsageSummary: async () => ({}) } },
      { provide: AiTemplatesService, useValue: { listTemplates: async () => [] } },
      { provide: AiToolRegistryService, useValue: { listTools: () => [] } },
      { provide: AiApprovalsService, useValue: { listApprovals: async () => [], reviewApproval: async () => ({}) } },
      { provide: AiConversationsService, useValue: { listConversations: async () => [], createConversation: async () => ({}) } },
      { provide: AgentOrchestratorService, useValue: { sendMessage: async () => ({}), listRuns: async () => [] } },
      { provide: AssetsService, useValue: { getStorageStatus: () => ({ isConfigured: false, provider: 'unconfigured' }) } },
      { provide: DiscoverService, useValue: { createResearch: async (_ws: string, _u: string, body: any) => ({ id: 'res-1', ...body }) } },
    ],
  })
  class Stage2c1aHttpTestModule {}

  const httpApp = await NestFactory.create(Stage2c1aHttpTestModule, { logger: false });
  const expressApp = httpApp.getHttpAdapter().getInstance();
  expressApp.set('trust proxy', false);
  httpApp.useGlobalFilters(new ApiExceptionFilter());
  await httpApp.listen(0, '127.0.0.1');
  const baseUrl = await httpApp.getUrl();

  const makeToken = (userId: string) =>
    signJwtHmacSha256(
      { sub: userId, email: `${userId}@example.com`, exp: Math.floor(Date.now() / 1000) + 300 },
      testJwtSecret,
    );

  try {
    await test('5.1 HTTP PATCH /workspaces/ws-1/ai/config rejects VIEWER and MEMBER with 403', async () => {
      for (const uid of ['u-viewer', 'u-member']) {
        const res = await fetch(`${baseUrl}/workspaces/ws-1/ai/config`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${makeToken(uid)}`,
          },
          body: JSON.stringify({ monthlyCostBudget: 999 }),
        });
        assert.strictEqual(res.status, 403, `Expected 403 for ${uid}, got ${res.status}`);
      }
    });

    await test('5.2 HTTP header-override attack (x-workspace-id: ws-attacker on /workspaces/ws-1) returns 403', async () => {
      const res = await fetch(`${baseUrl}/workspaces/ws-1/ai/config`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${makeToken('u-member')}`,
          'x-workspace-id': 'ws-attacker',
        },
        body: JSON.stringify({ monthlyCostBudget: 999 }),
      });
      assert.strictEqual(res.status, 403);
    });

    await test('5.3 HTTP invalid AI config payload returns structured HTTP 400 (not 500)', async () => {
      const res = await fetch(`${baseUrl}/workspaces/ws-1/ai/config`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${makeToken('u-owner')}`,
        },
        body: JSON.stringify({ monthlyCostBudget: -10 }),
      });
      assert.strictEqual(res.status, 400);
      const body = (await res.json()) as any;
      assert.strictEqual(body.success, false);
      assert.strictEqual(body.error?.code, 'VALIDATION_ERROR');
      assert(Array.isArray(body.error?.details) && body.error.details.length > 0);
    });

    await test('5.4 HTTP valid OWNER AI config update succeeds (200) with X-RateLimit-* headers', async () => {
      const res = await fetch(`${baseUrl}/workspaces/ws-1/ai/config`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${makeToken('u-owner')}`,
        },
        body: JSON.stringify({ monthlyCostBudget: 125 }),
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers.get('x-ratelimit-limit'), '20');
      assert(res.headers.get('x-ratelimit-remaining') !== null);
      assert(res.headers.get('x-ratelimit-reset') !== null);
    });

    await test('5.5 HTTP raw ZodError in DiscoverController converts cleanly to structured HTTP 400', async () => {
      const res = await fetch(`${baseUrl}/workspaces/ws-1/discover/research`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${makeToken('u-owner')}`,
        },
        body: JSON.stringify({ title: '', topic: '' }),
      });
      assert.strictEqual(res.status, 400);
      const body = (await res.json()) as any;
      assert.strictEqual(body.error?.code, 'VALIDATION_ERROR');
    });

    await test('5.6 HTTP GET /workspaces/ws-1/assets/storage-status restricts VIEWER/MEMBER (403) and allows ADMIN (200)', async () => {
      const memberRes = await fetch(`${baseUrl}/workspaces/ws-1/assets/storage-status`, {
        headers: { Authorization: `Bearer ${makeToken('u-member')}` },
      });
      assert.strictEqual(memberRes.status, 403);

      const adminRes = await fetch(`${baseUrl}/workspaces/ws-1/assets/storage-status`, {
        headers: { Authorization: `Bearer ${makeToken('u-admin')}` },
      });
      assert.strictEqual(adminRes.status, 200);
    });
  } finally {
    await httpApp.close();
    if (prevJwtSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevJwtSecret;
  }

  console.log('\n========================================================================');
  console.log(`Results: ${passed} PASSED, ${failed} FAILED (liveRedisTested=${liveRedisTested})`);
  console.log('========================================================================');

  await RateLimiterGuard.shutdownSharedRedis();
  if (failed > 0) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error('Fatal test suite error:', err);
  process.exitCode = 1;
});

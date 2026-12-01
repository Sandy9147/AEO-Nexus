import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RequestWithUser } from './jwt-auth.guard';
import { WorkspaceRole } from '@aeo-nexus/permissions';

export interface RequestWithWorkspace extends RequestWithUser {
  workspaceContext: {
    workspaceId: string;
    role: WorkspaceRole;
    rawRole: string;
    isOwner: boolean;
  };
}

/**
 * Maps legacy Prisma WorkspaceRole compatibility values onto the canonical
 * WorkspaceRole enum defined in @aeo-nexus/permissions without inventing new roles.
 */
export function normalizeWorkspaceRole(rawRole: string | null | undefined): WorkspaceRole {
  switch (rawRole) {
    case WorkspaceRole.WORKSPACE_OWNER:
      return WorkspaceRole.WORKSPACE_OWNER;
    case WorkspaceRole.WORKSPACE_ADMIN:
      return WorkspaceRole.WORKSPACE_ADMIN;
    case WorkspaceRole.WORKSPACE_MANAGER:
    case 'AGENCY_MANAGER':
      return WorkspaceRole.WORKSPACE_MANAGER;
    case WorkspaceRole.EDITOR:
    case 'WORKSPACE_MEMBER':
      return WorkspaceRole.EDITOR;
    case WorkspaceRole.VIEWER:
    case 'WORKSPACE_VIEWER':
    default:
      return WorkspaceRole.VIEWER;
  }
}

@Injectable()
export class WorkspaceMembershipGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithWorkspace>();
    const user = request.user;

    if (!user || !user.id) {
      throw new ForbiddenException('User is not authenticated');
    }

    const rawRouteWorkspaceId =
      (request.params?.['workspaceId'] as string | undefined) ||
      (request.params?.['id'] as string | undefined);
    const routeWorkspaceId = rawRouteWorkspaceId?.trim() || undefined;

    const rawHeaderWorkspaceId = request.headers['x-workspace-id'];
    const headerWorkspaceId =
      typeof rawHeaderWorkspaceId === 'string' && rawHeaderWorkspaceId.trim().length > 0
        ? rawHeaderWorkspaceId.trim()
        : undefined;

    const rawQueryWorkspaceId = request.query?.['workspaceId'];
    const queryWorkspaceId =
      typeof rawQueryWorkspaceId === 'string' && rawQueryWorkspaceId.trim().length > 0
        ? rawQueryWorkspaceId.trim()
        : undefined;

    // Prevent header-override bypass where x-workspace-id points to an attacker-owned
    // workspace while the route parameter targets a victim workspace.
    if (routeWorkspaceId && headerWorkspaceId && routeWorkspaceId !== headerWorkspaceId) {
      throw new ForbiddenException(
        'Workspace ID mismatch between route parameter and x-workspace-id header',
      );
    }

    const workspaceId = routeWorkspaceId || headerWorkspaceId || queryWorkspaceId;

    if (!workspaceId) {
      throw new BadRequestException(
        'Workspace ID is required (route parameter or x-workspace-id header)',
      );
    }

    // Server-side database verification of workspace membership
    const membership = await this.prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId,
          userId: user.id,
        },
      },
      include: {
        workspace: true,
      },
    });

    if (!membership || !membership.isActive || !membership.workspace.isActive) {
      throw new ForbiddenException('Access denied: You are not an active member of this workspace');
    }

    const normalizedRole = normalizeWorkspaceRole(String(membership.role));

    // Attach validated server-side workspace context
    request.workspaceContext = {
      workspaceId: membership.workspaceId,
      role: normalizedRole,
      rawRole: String(membership.role),
      isOwner: normalizedRole === WorkspaceRole.WORKSPACE_OWNER,
    };

    return true;
  }
}

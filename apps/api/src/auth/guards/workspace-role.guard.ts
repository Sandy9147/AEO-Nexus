import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RequestWithWorkspace, normalizeWorkspaceRole } from './workspace.guard';
import { WorkspaceRole } from '@aeo-nexus/permissions';

export const REQUIRED_WORKSPACE_ROLES_KEY = 'required_workspace_roles';
export const RequireWorkspaceRoles = (...roles: WorkspaceRole[]) =>
  SetMetadata(REQUIRED_WORKSPACE_ROLES_KEY, roles);

/**
 * Canonical workspace role groupings using only existing WorkspaceRole values.
 */
export const WORKSPACE_ADMIN_ROLES: WorkspaceRole[] = [
  WorkspaceRole.WORKSPACE_OWNER,
  WorkspaceRole.WORKSPACE_ADMIN,
];

export const WORKSPACE_MANAGER_ROLES: WorkspaceRole[] = [
  WorkspaceRole.WORKSPACE_OWNER,
  WorkspaceRole.WORKSPACE_ADMIN,
  WorkspaceRole.WORKSPACE_MANAGER,
];

export const WORKSPACE_WRITE_ROLES: WorkspaceRole[] = [
  WorkspaceRole.WORKSPACE_OWNER,
  WorkspaceRole.WORKSPACE_ADMIN,
  WorkspaceRole.WORKSPACE_MANAGER,
  WorkspaceRole.EDITOR,
];

@Injectable()
export class WorkspaceRoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<WorkspaceRole[]>(
      REQUIRED_WORKSPACE_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithWorkspace>();
    const workspaceContext = request.workspaceContext;

    if (!workspaceContext) {
      throw new ForbiddenException(
        'Workspace membership context missing. Ensure WorkspaceMembershipGuard runs first.',
      );
    }

    const effectiveRole = normalizeWorkspaceRole(workspaceContext.role);

    if (!requiredRoles.includes(effectiveRole)) {
      throw new ForbiddenException(
        'Access denied: Your workspace role is not authorized for this operation.',
      );
    }

    return true;
  }
}

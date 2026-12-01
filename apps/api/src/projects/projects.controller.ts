import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard, RequestWithUser } from '../auth/guards/jwt-auth.guard';
import { WorkspaceMembershipGuard } from '../auth/guards/workspace.guard';
import {
  WorkspaceRoleGuard,
  RequireWorkspaceRoles,
  WORKSPACE_ADMIN_ROLES,
  WORKSPACE_WRITE_ROLES,
} from '../auth/guards/workspace-role.guard';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import {
  CreateProjectRequest,
  CreateProjectSchema,
  UpdateProjectRequest,
  UpdateProjectSchema,
  CreateTaskRequest,
  CreateTaskSchema,
  UpdateTaskRequest,
  UpdateTaskSchema,
  CreateTaskCommentRequest,
  CreateTaskCommentSchema,
  CreateProjectCommentRequest,
  CreateProjectCommentSchema,
} from '@aeo-nexus/contracts';

@Controller('workspaces/:workspaceId')
@UseGuards(JwtAuthGuard, WorkspaceMembershipGuard, WorkspaceRoleGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // ---------------------------------------------------------------------------
  // Projects
  // ---------------------------------------------------------------------------

  @Get('projects')
  async listProjects(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Query('status') status?: string,
    @Query('search') search?: string,
  ) {
    const list = await this.projectsService.listProjects(workspaceId, req.user.id, {
      status,
      search,
    });
    return {
      success: true,
      data: list,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('projects')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createProject(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Body(new ZodValidationPipe(CreateProjectSchema)) body: CreateProjectRequest,
  ) {
    const project = await this.projectsService.createProject(workspaceId, req.user.id, body);
    return {
      success: true,
      data: project,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('projects/:projectId')
  async getProject(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
  ) {
    const project = await this.projectsService.getProject(workspaceId, req.user.id, projectId);
    return {
      success: true,
      data: project,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('projects/:projectId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async updateProject(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
    @Body(new ZodValidationPipe(UpdateProjectSchema)) body: UpdateProjectRequest,
  ) {
    const updated = await this.projectsService.updateProject(
      workspaceId,
      req.user.id,
      projectId,
      body,
    );
    return {
      success: true,
      data: updated,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('projects/:projectId/archive')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async archiveProject(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
  ) {
    const archived = await this.projectsService.archiveProject(
      workspaceId,
      req.user.id,
      projectId,
    );
    return {
      success: true,
      data: archived,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete('projects/:projectId')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async deleteProject(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
  ) {
    const result = await this.projectsService.deleteProject(workspaceId, req.user.id, projectId);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('projects/:projectId/tasks')
  async listProjectTasks(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
    @Query('status') status?: string,
  ) {
    const tasks = await this.projectsService.listProjectTasks(
      workspaceId,
      req.user.id,
      projectId,
      { status },
    );
    return {
      success: true,
      data: tasks,
      timestamp: new Date().toISOString(),
    };
  }

  // ---------------------------------------------------------------------------
  // Tasks
  // ---------------------------------------------------------------------------

  @Post('tasks')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createTask(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Body(new ZodValidationPipe(CreateTaskSchema)) body: CreateTaskRequest,
  ) {
    const task = await this.projectsService.createTask(workspaceId, req.user.id, body);
    return {
      success: true,
      data: task,
      timestamp: new Date().toISOString(),
    };
  }

  @Patch('tasks/:taskId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async updateTask(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('taskId') taskId: string,
    @Body(new ZodValidationPipe(UpdateTaskSchema)) body: UpdateTaskRequest,
  ) {
    const updated = await this.projectsService.updateTask(
      workspaceId,
      req.user.id,
      taskId,
      body,
    );
    return {
      success: true,
      data: updated,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete('tasks/:taskId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async deleteTask(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('taskId') taskId: string,
  ) {
    const result = await this.projectsService.deleteTask(workspaceId, req.user.id, taskId);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('tasks/:taskId/comments')
  async getTaskComments(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('taskId') taskId: string,
  ) {
    const comments = await this.projectsService.getTaskComments(
      workspaceId,
      req.user.id,
      taskId,
    );
    return {
      success: true,
      data: comments,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tasks/:taskId/comments')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createTaskComment(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('taskId') taskId: string,
    @Body(new ZodValidationPipe(CreateTaskCommentSchema)) body: CreateTaskCommentRequest,
  ) {
    const comment = await this.projectsService.createTaskComment(
      workspaceId,
      req.user.id,
      taskId,
      body,
    );
    return {
      success: true,
      data: comment,
      timestamp: new Date().toISOString(),
    };
  }

  // ---------------------------------------------------------------------------
  // Project Comments
  // ---------------------------------------------------------------------------

  @Get('projects/:projectId/comments')
  async getProjectComments(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
  ) {
    const comments = await this.projectsService.getProjectComments(
      workspaceId,
      req.user.id,
      projectId,
    );
    return {
      success: true,
      data: comments,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('projects/:projectId/comments')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createProjectComment(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('projectId') projectId: string,
    @Body(new ZodValidationPipe(CreateProjectCommentSchema)) body: CreateProjectCommentRequest,
  ) {
    const comment = await this.projectsService.createProjectComment(
      workspaceId,
      req.user.id,
      projectId,
      body,
    );
    return {
      success: true,
      data: comment,
      timestamp: new Date().toISOString(),
    };
  }
}

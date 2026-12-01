import {
  Controller,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { JwtAuthGuard, RequestWithUser } from '../auth/guards/jwt-auth.guard';
import { WorkspaceMembershipGuard } from '../auth/guards/workspace.guard';
import {
  WorkspaceRoleGuard,
  RequireWorkspaceRoles,
  WORKSPACE_ADMIN_ROLES,
  WORKSPACE_MANAGER_ROLES,
  WORKSPACE_WRITE_ROLES,
} from '../auth/guards/workspace-role.guard';
import { z } from 'zod';
import { WebsiteService } from './website.service';
import { WorkspacesService } from '../workspaces/workspaces.service';
import {
  CreateWebsiteProjectRequest,
  CreateWebsiteProjectSchema,
  GenerateWebsiteRequest,
  GenerateWebsiteSchema,
  UpdateWebsiteProjectRequest,
  UpdateWebsiteProjectSchema,
  UpdateWebsiteThemeRequest,
  UpdateWebsiteThemeSchema,
  CreateWebsitePageRequest,
  CreateWebsitePageSchema,
  UpdateWebsitePageRequest,
  UpdateWebsitePageSchema,
  SavePageSectionsRequest,
  SavePageSectionsSchema,
  RegenerateSectionRequest,
  RegenerateSectionSchema,
  PublishWebsiteRequest,
  PublishWebsiteSchema,
} from '@aeo-nexus/contracts';

const CreateWebsiteVersionSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  changeSummary: z.string().max(1000).optional(),
});

@Controller('workspaces/:workspaceId/build')
@UseGuards(JwtAuthGuard, WorkspaceMembershipGuard, WorkspaceRoleGuard)
export class WebsiteController {
  constructor(
    private readonly websiteService: WebsiteService,
    private readonly workspacesService: WorkspacesService,
  ) {}

  // ---------------------------------------------------------------------------
  // Overview & Listing
  // ---------------------------------------------------------------------------

  @Get('overview')
  async getOverview(
    @Param('workspaceId') workspaceId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.getOverview(workspaceId);
  }

  @Get('websites')
  async listWebsites(
    @Param('workspaceId') workspaceId: string,
    @Req() req: RequestWithUser,
    @Query('status') status?: string,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.listWebsites(workspaceId, status);
  }

  // ---------------------------------------------------------------------------
  // Project Lifecycle
  // ---------------------------------------------------------------------------

  @Post('websites')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createWebsite(
    @Param('workspaceId') workspaceId: string,
    @Req() req: RequestWithUser,
    @Body() body: CreateWebsiteProjectRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = CreateWebsiteProjectSchema.parse(body);
    return this.websiteService.createWebsite(workspaceId, req.user.id, validated);
  }

  @Post('websites/generate')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async generateWebsite(
    @Param('workspaceId') workspaceId: string,
    @Req() req: RequestWithUser,
    @Body() body: GenerateWebsiteRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = GenerateWebsiteSchema.parse(body);
    return this.websiteService.generateWebsite(workspaceId, req.user.id, validated);
  }

  @Get('websites/:websiteId')
  async getWebsite(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.getWebsite(workspaceId, websiteId);
  }

  @Patch('websites/:websiteId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async updateWebsite(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
    @Body() body: UpdateWebsiteProjectRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = UpdateWebsiteProjectSchema.parse(body);
    return this.websiteService.updateWebsite(workspaceId, websiteId, validated);
  }

  @Delete('websites/:websiteId')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async deleteWebsite(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.deleteWebsite(workspaceId, websiteId);
  }

  // ---------------------------------------------------------------------------
  // Theme
  // ---------------------------------------------------------------------------

  @Patch('websites/:websiteId/theme')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async updateTheme(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
    @Body() body: UpdateWebsiteThemeRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = UpdateWebsiteThemeSchema.parse(body);
    return this.websiteService.updateTheme(workspaceId, websiteId, validated);
  }

  // ---------------------------------------------------------------------------
  // Pages & Sections
  // ---------------------------------------------------------------------------

  @Post('websites/:websiteId/pages')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createPage(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
    @Body() body: CreateWebsitePageRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = CreateWebsitePageSchema.parse(body);
    return this.websiteService.createPage(workspaceId, websiteId, validated);
  }

  @Patch('websites/:websiteId/pages/:pageId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async updatePage(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Param('pageId') pageId: string,
    @Req() req: RequestWithUser,
    @Body() body: UpdateWebsitePageRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = UpdateWebsitePageSchema.parse(body);
    return this.websiteService.updatePage(workspaceId, websiteId, pageId, validated);
  }

  @Delete('websites/:websiteId/pages/:pageId')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async deletePage(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Param('pageId') pageId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.deletePage(workspaceId, websiteId, pageId);
  }

  @Put('websites/:websiteId/pages/:pageId/sections')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async savePageSections(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Param('pageId') pageId: string,
    @Req() req: RequestWithUser,
    @Body() body: SavePageSectionsRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = SavePageSectionsSchema.parse(body);
    return this.websiteService.savePageSections(workspaceId, websiteId, pageId, validated.sections);
  }

  @Post('websites/:websiteId/pages/:pageId/sections/:sectionId/regenerate')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async regenerateSection(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Param('pageId') pageId: string,
    @Param('sectionId') sectionId: string,
    @Req() req: RequestWithUser,
    @Body() body: RegenerateSectionRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = RegenerateSectionSchema.parse(body);
    return this.websiteService.regenerateSection(workspaceId, websiteId, pageId, sectionId, validated);
  }

  // ---------------------------------------------------------------------------
  // Versions
  // ---------------------------------------------------------------------------

  @Get('websites/:websiteId/versions')
  async listVersions(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.listVersions(workspaceId, websiteId);
  }

  @Post('websites/:websiteId/versions')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createVersion(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
    @Body() body: { title?: string; changeSummary?: string },
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = CreateWebsiteVersionSchema.parse(body ?? {});
    return this.websiteService.createVersion(
      workspaceId,
      websiteId,
      req.user.id,
      validated.title,
      validated.changeSummary,
    );
  }

  @Post('websites/:websiteId/versions/:versionId/restore')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async restoreVersion(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Param('versionId') versionId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.restoreVersion(workspaceId, websiteId, versionId);
  }

  // ---------------------------------------------------------------------------
  // Publishing
  // ---------------------------------------------------------------------------

  @Post('websites/:websiteId/publish')
  @RequireWorkspaceRoles(...WORKSPACE_MANAGER_ROLES)
  async publishWebsite(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
    @Body() body: PublishWebsiteRequest,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    const validated = PublishWebsiteSchema.parse(body);
    return this.websiteService.publishWebsite(workspaceId, websiteId, req.user.id, validated.subdomain);
  }

  @Post('websites/:websiteId/unpublish')
  @RequireWorkspaceRoles(...WORKSPACE_MANAGER_ROLES)
  async unpublishWebsite(
    @Param('workspaceId') workspaceId: string,
    @Param('websiteId') websiteId: string,
    @Req() req: RequestWithUser,
  ) {
    await this.workspacesService.verifyMembership(workspaceId, req.user.id);
    return this.websiteService.unpublishWebsite(workspaceId, websiteId);
  }
}

// ---------------------------------------------------------------------------
// Public Controller (Unauthenticated, Rate Limited Safe Platform Gateway)
// ---------------------------------------------------------------------------

@Controller('public/websites')
export class PublicWebsiteController {
  constructor(private readonly websiteService: WebsiteService) {}

  @Get(':subdomain')
  async getPublicWebsite(@Param('subdomain') subdomain: string) {
    return this.websiteService.getPublicWebsite(subdomain);
  }
}


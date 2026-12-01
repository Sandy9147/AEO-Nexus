import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AssetsService } from './assets.service';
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
  CreateAssetFolderRequest,
  CreateAssetFolderSchema,
  CreateAssetMetadataRequest,
  CreateAssetMetadataSchema,
  PresignedUploadRequest,
  PresignedUploadRequestSchema,
} from '@aeo-nexus/contracts';

@Controller('workspaces/:workspaceId/assets')
@UseGuards(JwtAuthGuard, WorkspaceMembershipGuard, WorkspaceRoleGuard)
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Get('storage-status')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async getStorageStatus() {
    return {
      success: true,
      data: this.assetsService.getStorageStatus(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('folders')
  async getFolders(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
  ) {
    const folders = await this.assetsService.getFolders(workspaceId, req.user.id);
    return {
      success: true,
      data: folders,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('folders')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createFolder(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Body(new ZodValidationPipe(CreateAssetFolderSchema)) body: CreateAssetFolderRequest,
  ) {
    const folder = await this.assetsService.createFolder(workspaceId, req.user.id, body);
    return {
      success: true,
      data: folder,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete('folders/:folderId')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async deleteFolder(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('folderId') folderId: string,
  ) {
    const result = await this.assetsService.deleteFolder(workspaceId, req.user.id, folderId);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('upload-url')
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async requestUploadUrl(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Body(new ZodValidationPipe(PresignedUploadRequestSchema)) body: PresignedUploadRequest,
  ) {
    const result = await this.assetsService.requestPresignedUpload(workspaceId, req.user.id, body);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get()
  async getAssets(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Query('folderId') folderId?: string,
    @Query('search') search?: string,
  ) {
    const assets = await this.assetsService.getAssets(workspaceId, req.user.id, {
      folderId,
      search,
    });
    return {
      success: true,
      data: assets,
      timestamp: new Date().toISOString(),
    };
  }

  @Post()
  @RequireWorkspaceRoles(...WORKSPACE_WRITE_ROLES)
  async createAsset(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Body(new ZodValidationPipe(CreateAssetMetadataSchema)) body: CreateAssetMetadataRequest,
  ) {
    const asset = await this.assetsService.createAsset(workspaceId, req.user.id, body);
    return {
      success: true,
      data: asset,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':assetId')
  async getAsset(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('assetId') assetId: string,
  ) {
    const asset = await this.assetsService.getAsset(workspaceId, req.user.id, assetId);
    return {
      success: true,
      data: asset,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete(':assetId')
  @RequireWorkspaceRoles(...WORKSPACE_ADMIN_ROLES)
  async deleteAsset(
    @Req() req: RequestWithUser,
    @Param('workspaceId') workspaceId: string,
    @Param('assetId') assetId: string,
  ) {
    const result = await this.assetsService.deleteAsset(workspaceId, req.user.id, assetId);
    return {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }
}

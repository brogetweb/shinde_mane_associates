import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';


import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { WebsiteContentService } from './website-content.service.js';
import { CreateWebsiteContentDto } from './dto/create-website-content.dto.js';
import { UpdateWebsiteContentDto } from './dto/update-website-content.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Website Content')
@Controller('website-content')
export class WebsiteContentController {
  constructor(
    private readonly websiteContentService: WebsiteContentService,
  ) {}

  // PUBLIC ROUTES

  @Get('public/item/:slug')
  getPublicItem(@Param('slug') slug: string) {
    return this.websiteContentService.getPublicItem(slug);
  }

  @Get('public/:type')
  getPublicContent(@Param('type') type: string) {
    return this.websiteContentService.getPublicContent(type);
  }

  // ADMIN ROUTES

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin')
  getAllAdminContent(@Query('type') type?: string) {
    return this.websiteContentService.getAllAdminContent(type);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin/:id')
  getAdminItem(@Param('id') id: string) {
    return this.websiteContentService.getAdminItem(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateWebsiteContentDto) {
    return this.websiteContentService.create(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateWebsiteContentDto,
  ) {
    return this.websiteContentService.update(id, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.websiteContentService.delete(id);
  }
}
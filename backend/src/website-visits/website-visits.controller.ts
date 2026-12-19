
import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { WebsiteVisitsService } from './website-visits.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Website Visits')
@Controller('website-visits')
export class WebsiteVisitsController {
  constructor(
    private readonly websiteVisitsService: WebsiteVisitsService,
  ) {}

  // PUBLIC: Record a website visit
  @Post()
  create(
    @Body()
    dto: {
      visitorId: string;
      page: string;
      referrer?: string;
    },
  ) {
    return this.websiteVisitsService.create(dto);
  }

  // ADMIN: Get website statistics
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('stats')
  getStats(@Query('period') period: string) {
    return this.websiteVisitsService.getStats(period);
  }
}

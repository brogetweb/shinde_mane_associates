
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  WebsiteVisit,
  WebsiteVisitSchema,
} from './schemas/website-visit.schema.js';

import { WebsiteVisitsController } from './website-visits.controller.js';
import { WebsiteVisitsService } from './website-visits.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: WebsiteVisit.name,
        schema: WebsiteVisitSchema,
      },
    ]),
  ],
  controllers: [WebsiteVisitsController],
  providers: [WebsiteVisitsService],
  exports: [WebsiteVisitsService],
})
export class WebsiteVisitsModule {}

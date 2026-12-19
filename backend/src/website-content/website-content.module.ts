import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { WebsiteContentController } from './website-content.controller.js';
import { WebsiteContentService } from './website-content.service.js';

import {
  WebsiteContent,
  WebsiteContentSchema,
} from './schemas/website-content.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: WebsiteContent.name,
        schema: WebsiteContentSchema,
      },
    ]),
  ],
  controllers: [WebsiteContentController],
  providers: [WebsiteContentService],
  exports: [WebsiteContentService],
})
export class WebsiteContentModule {}
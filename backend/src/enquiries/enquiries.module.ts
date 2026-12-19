import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { EnquiriesController } from './enquiries.controller.js';
import { EnquiriesService } from './enquiries.service.js';

import {
  Enquiry,
  EnquirySchema,
} from './schemas/enquiry.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Enquiry.name,
        schema: EnquirySchema,
      },
    ]),
  ],
  controllers: [EnquiriesController],
  providers: [EnquiriesService],
})
export class EnquiriesModule {}
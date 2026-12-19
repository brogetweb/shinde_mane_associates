
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CareerApplicationsController } from './career-applications.controller.js';
import { CareerApplicationsService } from './career-applications.service.js';

import {
  CareerApplication,
  CareerApplicationSchema,
} from './schemas/career-application.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: CareerApplication.name,
        schema: CareerApplicationSchema,
      },
    ]),
  ],

  controllers: [CareerApplicationsController],

  providers: [CareerApplicationsService],
})
export class CareerApplicationsModule {}

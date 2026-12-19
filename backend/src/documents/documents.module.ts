import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import {
  CaseFile,
  CaseFileSchema,
} from './schemas/document.schema.js';

import {
  LegalCase,
  LegalCaseSchema,
} from '../cases/schemas/case.schema.js';

import { DocumentsController } from './documents.controller.js';
import { DocumentsService } from './documents.service.js';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([
      { name: CaseFile.name, schema: CaseFileSchema },
      { name: LegalCase.name, schema: LegalCaseSchema },
    ]),
  ],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}

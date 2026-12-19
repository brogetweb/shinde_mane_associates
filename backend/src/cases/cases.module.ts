import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  LegalCase,
  LegalCaseSchema,
} from './schemas/case.schema.js';

import { CasesController } from './cases.controller.js';
import { CasesService } from './cases.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LegalCase.name, schema: LegalCaseSchema },
    ]),
  ],
  controllers: [CasesController],
  providers: [CasesService],
  exports: [CasesService],
})
export class CasesModule {}
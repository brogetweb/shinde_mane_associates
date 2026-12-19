import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { getModelToken } from '@nestjs/mongoose';
import { DocumentsService } from './documents.service.js';
import { CaseFile } from './schemas/document.schema.js';
import { LegalCase } from '../cases/schemas/case.schema.js';

describe('DocumentsService', () => {
  let service: DocumentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DocumentsService,
        {
          provide: ConfigService,
          useValue: {
            get: () => 'test',
          },
        },
        {
          provide: getModelToken(CaseFile.name),
          useValue: {},
        },
        {
          provide: getModelToken(LegalCase.name),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<DocumentsService>(DocumentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

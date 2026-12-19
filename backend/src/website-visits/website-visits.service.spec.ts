import { Test, TestingModule } from '@nestjs/testing';
import { WebsiteVisitsService } from './website-visits.service.js';

describe('WebsiteVisitsService', () => {
  let service: WebsiteVisitsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WebsiteVisitsService],
    }).compile();

    service = module.get<WebsiteVisitsService>(WebsiteVisitsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

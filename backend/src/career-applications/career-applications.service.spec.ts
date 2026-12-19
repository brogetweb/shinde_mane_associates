import { Test, TestingModule } from '@nestjs/testing';
import { CareerApplicationsService } from './career-applications.service.js';

describe('CareerApplicationsService', () => {
  let service: CareerApplicationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CareerApplicationsService],
    }).compile();

    service = module.get<CareerApplicationsService>(CareerApplicationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

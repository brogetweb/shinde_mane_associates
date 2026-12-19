import { Test, TestingModule } from '@nestjs/testing';
import { WebsiteVisitsController } from './website-visits.controller.js';

describe('WebsiteVisitsController', () => {
  let controller: WebsiteVisitsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WebsiteVisitsController],
    }).compile();

    controller = module.get<WebsiteVisitsController>(WebsiteVisitsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { CareerApplicationsController } from './career-applications.controller.js';

describe('CareerApplicationsController', () => {
  let controller: CareerApplicationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CareerApplicationsController],
    }).compile();

    controller = module.get<CareerApplicationsController>(CareerApplicationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

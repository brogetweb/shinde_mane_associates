
import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { extname } from 'path';

import { CareerApplicationsService } from './career-applications.service.js';

@Controller('career-applications')
export class CareerApplicationsController {
  constructor(
    private readonly careerApplicationsService: CareerApplicationsService,
  ) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('cv', {
      storage: memoryStorage(),

      limits: {
        fileSize: 5 * 1024 * 1024,
      },

      fileFilter: (req, file, callback) => {
        const allowedExtensions = ['.pdf', '.doc', '.docx'];

        const allowedMimeTypes = [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];

        const extension = extname(file.originalname).toLowerCase();

        if (
          !allowedExtensions.includes(extension) ||
          !allowedMimeTypes.includes(file.mimetype)
        ) {
          return callback(
            new BadRequestException(
              'Only PDF, DOC and DOCX files are allowed.',
            ),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  async submitApplication(
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.careerApplicationsService.create(body, file);
  }
}

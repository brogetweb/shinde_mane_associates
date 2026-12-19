
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  UseGuards,
  Req,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { basename, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('uploads')
@UseGuards(JwtAuthGuard)
export class UploadsController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
       destination: (req: Request, file, callback) => {
  console.log("UPLOAD URL:", req.originalUrl);
  console.log("UPLOAD QUERY:", req.query);
  console.log("FOLDER VALUE:", req.query.folder);

  const folderValue = req.query.folder;

  const folder =
    typeof folderValue === "string" &&
    /^[a-zA-Z0-9_-]+$/.test(folderValue)
      ? folderValue
      : "general";

  console.log("FINAL UPLOAD FOLDER:", folder);

  const uploadPath = join(process.cwd(), "uploads", folder);

  if (!existsSync(uploadPath)) {
    mkdirSync(uploadPath, { recursive: true });
  }

  callback(null, uploadPath);
},
        filename: (req, file, callback) => {
          const originalName = basename(file.originalname)
            .replace(/[^a-zA-Z0-9._-]/g, '_');

          callback(null, originalName);
        },
      }),

      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(
            new BadRequestException('Only image files are allowed'),
            false,
          );
        }

        callback(null, true);
      },

      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ) {
    if (!file) {
      throw new BadRequestException('Please select an image');
    }

    const folder = String(req.query.folder || 'general')
      .replace(/[^a-zA-Z0-9_-]/g, '');

    return {
      message: 'Image uploaded successfully',
      filename: file.filename,
      folder,
      url: `/uploads/${folder}/${file.filename}`,
    };
  }
}

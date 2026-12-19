import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class UploadsService {
  private readonly uploadPath = join(process.cwd(), 'uploads');

  constructor() {
    if (!existsSync(this.uploadPath)) {
      mkdirSync(this.uploadPath, { recursive: true });
    }
  }

  getUploadFolder(folder?: string): string {
    const safeFolder = (folder || 'general').replace(/[^a-zA-Z0-9_-]/g, '');

    if (!safeFolder) {
      throw new BadRequestException('Invalid upload folder');
    }

    const folderPath = join(this.uploadPath, safeFolder);

    if (!existsSync(folderPath)) {
      mkdirSync(folderPath, { recursive: true });
    }

    return folderPath;
  }

  getImageUrl(folder: string, filename: string): string {
    return `/uploads/${folder}/${filename}`;
  }
}
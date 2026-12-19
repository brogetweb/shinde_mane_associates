import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class UploadsService {
  private readonly uploadPath = join(process.cwd(), 'uploads');

  constructor(private readonly configService: ConfigService) {
    if (!existsSync(this.uploadPath)) {
      mkdirSync(this.uploadPath, { recursive: true });
    }

    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
      secure: true,
    });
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

  async uploadImage(
    file: Express.Multer.File,
    folder?: string,
  ): Promise<{ url: string; publicId: string }> {
    if (!file?.buffer) {
      throw new BadRequestException('Please select an image');
    }

    const safeFolder = (folder || 'general').replace(/[^a-zA-Z0-9_-]/g, '') || 'general';

    const result = await new Promise<{
      secure_url: string;
      public_id: string;
    }>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `shinde-mane-associates/${safeFolder}`,
          public_id: randomUUID(),
          resource_type: 'image',
        },
        (error, uploaded) => {
          if (error || !uploaded) {
            reject(error || new Error('Cloudinary did not return an upload result.'));
            return;
          }

          resolve(uploaded);
        },
      );

      uploadStream.end(file.buffer);
    }).catch((error) => {
      console.error('Cloudinary image upload error:', error);
      throw new InternalServerErrorException('Unable to upload image');
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  }
}

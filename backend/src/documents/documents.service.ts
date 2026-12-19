import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { unlink } from 'fs/promises';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { randomUUID } from 'crypto';
import { v2 as cloudinary } from 'cloudinary';
import type { Response } from 'express';

import {
  CaseFile,
  StoredDocument,
} from './schemas/document.schema.js';

import {
  LegalCase,
  CaseDocument,
} from '../cases/schemas/case.schema.js';

const CLOUDINARY_PREFIX = 'cloudinary:';

@Injectable()
export class DocumentsService {
  private readonly localStoragePath = join(
    process.cwd(),
    'private-uploads',
    'cases',
  );

  constructor(
    @InjectModel(CaseFile.name)
    private readonly documentModel: Model<StoredDocument>,

    @InjectModel(LegalCase.name)
    private readonly caseModel: Model<CaseDocument>,

    private readonly configService: ConfigService,
  ) {
    mkdirSync(this.localStoragePath, { recursive: true });

    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
      secure: true,
    });
  }

  async upload(
    file: Express.Multer.File,
    data: any,
    adminId: string,
  ) {
    if (!file) {
      throw new BadRequestException('Please select a file');
    }

    let caseObjectId: Types.ObjectId | null = null;

    if (data.caseId && data.caseId.trim() !== '') {
      if (!Types.ObjectId.isValid(data.caseId)) {
        throw new BadRequestException('Invalid case ID');
      }

      const legalCase = await this.caseModel.findById(data.caseId);

      if (!legalCase) {
        throw new NotFoundException('Associated case not found');
      }

      caseObjectId = legalCase._id as Types.ObjectId;
    }

    const uploaded = await this.uploadToCloudinary(file);

    try {
      return await this.documentModel.create({
        originalName: file.originalname,
        storedName: uploaded.publicId,
        filePath: `${CLOUDINARY_PREFIX}${uploaded.publicId}`,
        mimeType: file.mimetype,
        size: file.size,
        category: data.category || 'Other',
        description: data.description || '',
        caseId: caseObjectId,
        uploadedBy: new Types.ObjectId(adminId),
      });
    } catch (error) {
      await this.deleteCloudinaryFile(uploaded.publicId);
      throw error;
    }
  }

  async findAll(
    caseId?: string,
    search?: string,
    category?: string,
  ) {
    const filter: any = {};

    if (caseId?.trim()) {
      if (!Types.ObjectId.isValid(caseId)) {
        throw new BadRequestException('Invalid case ID');
      }

      filter.caseId = new Types.ObjectId(caseId);
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search?.trim()) {
      filter.originalName = {
        $regex: search.trim(),
        $options: 'i',
      };
    }

    return this.documentModel
      .find(filter)
      .populate('caseId', 'caseId clientName caseNumber')
      .sort({ createdAt: -1 })
      .select('-filePath -storedName')
      .lean();
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid document ID');
    }

    const document = await this.documentModel.findById(id);

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    return document;
  }

  async download(id: string, response: Response) {
    const document = await this.findOne(id);

    if (document.filePath.startsWith(CLOUDINARY_PREFIX)) {
      const publicId = document.filePath.slice(CLOUDINARY_PREFIX.length);
      const format = extname(document.originalName).replace('.', '') || undefined;
      const signedUrl = cloudinary.utils.private_download_url(
        publicId,
        format || '',
        {
          resource_type: 'raw',
          type: 'authenticated',
          expires_at: Math.floor(Date.now() / 1000) + 120,
        },
      );

      const fileResponse = await fetch(signedUrl);

      if (!fileResponse.ok || !fileResponse.body) {
        throw new NotFoundException('Document file is no longer available');
      }

      const fileBuffer = Buffer.from(await fileResponse.arrayBuffer());

      response.setHeader(
        'Content-Type',
        document.mimeType || 'application/octet-stream',
      );
      response.setHeader(
        'Content-Disposition',
        `attachment; filename="${document.originalName.replace(/"/g, '')}"`,
      );
      response.send(fileBuffer);
      return;
    }

    if (!existsSync(document.filePath)) {
      throw new NotFoundException('Document file is no longer available');
    }

    response.download(document.filePath, document.originalName);
  }

  async deletePhysicalFile(filePath: string) {
    if (!filePath) {
      return;
    }

    if (filePath.startsWith(CLOUDINARY_PREFIX)) {
      await this.deleteCloudinaryFile(
        filePath.slice(CLOUDINARY_PREFIX.length),
      );
      return;
    }

    if (existsSync(filePath)) {
      await unlink(filePath);
    }
  }

  async remove(id: string) {
    const document = await this.findOne(id);

    await this.deletePhysicalFile(document.filePath);
    await this.documentModel.findByIdAndDelete(id);

    return {
      message: 'Document deleted successfully',
    };
  }

  private async uploadToCloudinary(file: Express.Multer.File) {
    if (!file.buffer) {
      throw new BadRequestException('Please select a file');
    }

    try {
      const uploaded = await new Promise<{ public_id: string }>(
        (resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: 'shinde-mane-associates/case-documents',
              public_id: randomUUID(),
              resource_type: 'raw',
              type: 'authenticated',
            },
            (error, result) => {
              if (error || !result) {
                reject(
                  error ||
                    new Error('Cloudinary did not return an upload result.'),
                );
                return;
              }

              resolve(result);
            },
          );

          uploadStream.end(file.buffer);
        },
      );

      return { publicId: uploaded.public_id };
    } catch (error) {
      console.error('Cloudinary document upload error:', error);
      throw new InternalServerErrorException('Unable to upload document');
    }
  }

  private async deleteCloudinaryFile(publicId: string) {
    try {
      await cloudinary.uploader.destroy(publicId, {
        resource_type: 'raw',
        type: 'authenticated',
      });
    } catch (error) {
      console.error('Cloudinary document cleanup error:', error);
    }
  }
}

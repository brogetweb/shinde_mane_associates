
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { unlink } from 'fs/promises';
import { existsSync } from 'fs';

import {
  CaseFile,
  StoredDocument,
} from './schemas/document.schema.js';

import {
  LegalCase,
  CaseDocument,
} from '../cases/schemas/case.schema.js';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectModel(CaseFile.name)
    private readonly documentModel: Model<StoredDocument>,

    @InjectModel(LegalCase.name)
    private readonly caseModel: Model<CaseDocument>,
  ) {}

  async upload(
    file: Express.Multer.File,
    data: any,
    adminId: string,
  ) {
    if (!file) {
      throw new BadRequestException('Please select a file');
    }

    let caseObjectId: Types.ObjectId | null = null;

    // Case ID is optional
    if (data.caseId && data.caseId.trim() !== '') {
      if (!Types.ObjectId.isValid(data.caseId)) {
        await this.deletePhysicalFile(file.path);
        throw new BadRequestException('Invalid case ID');
      }

      const legalCase = await this.caseModel.findById(data.caseId);

      if (!legalCase) {
        await this.deletePhysicalFile(file.path);
        throw new NotFoundException('Associated case not found');
      }

      caseObjectId = legalCase._id as Types.ObjectId;
    }

    return this.documentModel.create({
      originalName: file.originalname,
      storedName: file.filename,
      filePath: file.path,
      mimeType: file.mimetype,
      size: file.size,
      category: data.category || 'Other',
      description: data.description || '',
      caseId: caseObjectId,
      uploadedBy: new Types.ObjectId(adminId),
    });
  }

  // async findAll(
  //   caseId?: string,
  //   search?: string,
  //   category?: string,
  // ) {
  //   const filter: any = {};

  //   if (caseId && caseId.trim() !== '') {
  //     if (!Types.ObjectId.isValid(caseId)) {
  //       throw new BadRequestException('Invalid case ID');
  //     }

  //     filter.caseId = new Types.ObjectId(caseId);
  //   }

  //   if (category && category !== 'All') {
  //     filter.category = category;
  //   }

  //   if (search?.trim()) {
  //     filter.originalName = {
  //       $regex: search.trim(),
  //       $options: 'i',
  //     };
  //   }

  //   return this.documentModel
  //     .find(filter)
  //     .populate('caseId', 'caseId clientName caseNumber')
  //     .sort({ createdAt: -1 })
  //     .select('-filePath -storedName')
  //     .lean();
  // }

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

  async deletePhysicalFile(filePath: string) {
    if (filePath && existsSync(filePath)) {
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
}

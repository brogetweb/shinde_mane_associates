import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import {
  Model,
  isValidObjectId,
} from 'mongoose';

import {
  WebsiteContent,
  WebsiteContentDocument,
  WebsiteContentType,
} from './schemas/website-content.schema.js';

import { CreateWebsiteContentDto } from './dto/create-website-content.dto.js';
import { UpdateWebsiteContentDto } from './dto/update-website-content.dto.js';

@Injectable()
export class WebsiteContentService {
  constructor(
    @InjectModel(WebsiteContent.name)
    private readonly websiteContentModel: Model<WebsiteContentDocument>,
  ) {}

 async getPublicContent(type: string) {
  if (
    !Object.values(WebsiteContentType).includes(
      type as WebsiteContentType,
    )
  ) {
    throw new BadRequestException('Invalid content type');
  }

  const contentType = type as WebsiteContentType;

  return this.websiteContentModel
    .find({
      type: contentType,
      published: true,
    })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean()
    .exec();
}

  async getPublicItem(slug: string) {
    const item = await this.websiteContentModel.findOne({
      slug,
      published: true,
    });

    if (!item) {
      throw new NotFoundException('Website content not found');
    }

    return item;
  }

  async getAllAdminContent(type?: string) {
    const filter: Record<string, any> = {};

    if (type) {
      if (!Object.values(WebsiteContentType).includes(type as WebsiteContentType)) {
        throw new BadRequestException('Invalid content type');
      }

      filter.type = type;
    }

    return this.websiteContentModel
      .find(filter)
      .sort({ type: 1, displayOrder: 1, createdAt: -1 })
      .lean();
  }

  async getAdminItem(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid website content ID');
    }

    const item = await this.websiteContentModel.findById(id);

    if (!item) {
      throw new NotFoundException('Website content not found');
    }

    return item;
  }

  async create(dto: CreateWebsiteContentDto) {
    return this.websiteContentModel.create(dto);
  }

  async update(id: string, dto: UpdateWebsiteContentDto) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid website content ID');
    }

    const updated = await this.websiteContentModel.findByIdAndUpdate(
      id,
      { $set: dto },
      { new: true, runValidators: true },
    );

    if (!updated) {
      throw new NotFoundException('Website content not found');
    }

    return updated;
  }

  async delete(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid website content ID');
    }

    const deleted = await this.websiteContentModel.findByIdAndDelete(id);

    if (!deleted) {
      throw new NotFoundException('Website content not found');
    }

    return {
      message: 'Website content deleted successfully',
    };
  }
}
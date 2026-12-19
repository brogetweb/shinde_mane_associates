import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

import {
  Enquiry,
  EnquiryDocument,
} from './schemas/enquiry.schema.js';

import { CreateEnquiryDto } from './dto/create-enquiry.dto.js';
import { UpdateEnquiryStatusDto } from './dto/update-enquiry-status.dto.js';

@Injectable()
export class EnquiriesService {
  constructor(
    @InjectModel(Enquiry.name)
    private readonly enquiryModel: Model<EnquiryDocument>,
  ) {}

  async create(dto: CreateEnquiryDto) {
    if (!dto.email?.trim() && !dto.phone?.trim()) {
      throw new BadRequestException(
        'Please provide either a phone number or an email address',
      );
    }

    return this.enquiryModel.create(dto);
  }

  async findAll() {
    return this.enquiryModel
      .find()
      .sort({ createdAt: -1 })
      .lean();
  }

  async updateStatus(
    id: string,
    dto: UpdateEnquiryStatusDto,
  ) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid enquiry ID');
    }

    const enquiry = await this.enquiryModel.findByIdAndUpdate(
      id,
      { status: dto.status },
      { new: true, runValidators: true },
    );

    if (!enquiry) {
      throw new NotFoundException('Enquiry not found');
    }

    return enquiry;
  }

  async delete(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid enquiry ID');
    }

    const enquiry = await this.enquiryModel.findByIdAndDelete(id);

    if (!enquiry) {
      throw new NotFoundException('Enquiry not found');
    }

    return {
      message: 'Enquiry deleted successfully',
    };
  }

  async getStats() {
  const [total, statusCounts, recentEnquiries] = await Promise.all([
    this.enquiryModel.countDocuments(),

    this.enquiryModel.aggregate([
      {
        $group: {
          _id: { $ifNull: ['$status', 'new'] },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]),

    this.enquiryModel
      .find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const byStatus = statusCounts.reduce((result, item) => {
    result[item._id] = item.count;
    return result;
  }, {});

  return {
    total,
    byStatus,
    recentEnquiries,
  };
}
}
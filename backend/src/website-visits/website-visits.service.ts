
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  WebsiteVisit,
  WebsiteVisitDocument,
} from './schemas/website-visit.schema.js';

@Injectable()
export class WebsiteVisitsService {
  constructor(
    @InjectModel(WebsiteVisit.name)
    private readonly visitModel: Model<WebsiteVisitDocument>,
  ) {}

  // Record a page visit
  async create(dto: {
    visitorId: string;
    page: string;
    referrer?: string;
  }) {
    const visitorId = dto.visitorId?.trim();
    const page = dto.page?.trim();

    if (!visitorId || !page) {
      throw new BadRequestException(
        'Visitor ID and page are required',
      );
    }

    if (
      visitorId.length > 100 ||
      page.length > 300 ||
      (dto.referrer?.length ?? 0) > 1000
    ) {
      throw new BadRequestException('Invalid visit data');
    }

    if (!page.startsWith('/') || page.startsWith('//')) {
      throw new BadRequestException('Invalid page path');
    }

    return this.visitModel.create({
      visitorId,
      page,
      referrer: dto.referrer || '',
    });
  }

  // Get all website statistics
  async getStats(period = '7days') {
    const now = new Date();
    const startDate = new Date(now);

    if (period === 'today') {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === '30days') {
      startDate.setDate(startDate.getDate() - 29);
      startDate.setHours(0, 0, 0, 0);
    } else if (period === '90days') {
      startDate.setDate(startDate.getDate() - 89);
      startDate.setHours(0, 0, 0, 0);
    } else {
      period = '7days';
      startDate.setDate(startDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
    }

    const [
      totalVisits,
      periodVisits,
      uniqueVisitors,
      pageStats,
      dailyStats,
    ] = await Promise.all([
      this.visitModel.countDocuments(),

      this.visitModel.countDocuments({
        createdAt: { $gte: startDate, $lte: now },
      }),

      this.visitModel.distinct('visitorId', {
        createdAt: { $gte: startDate, $lte: now },
      }),

      this.visitModel.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate, $lte: now },
          },
        },
        {
          $group: {
            _id: '$page',
            visits: { $sum: 1 },
          },
        },
        { $sort: { visits: -1 } },
        { $limit: 10 },
      ]),

      this.visitModel.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate, $lte: now },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$createdAt',
                timezone: 'Asia/Kolkata',
              },
            },
            visits: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    return {
      totalVisits,
      periodVisits,
      uniqueVisitors: uniqueVisitors.length,
      popularPages: pageStats.map((item) => ({
        page: item._id,
        visits: item.visits,
      })),
      dailyVisits: dailyStats.map((item) => ({
        date: item._id,
        visits: item.visits,
      })),
      period,
    };
  }
}

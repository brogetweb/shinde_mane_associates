import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { randomUUID } from 'crypto';

import { LegalCase, CaseDocument } from './schemas/case.schema.js';
import { CreateCaseDto } from './dto/create-case.dto.js';

@Injectable()
export class CasesService {
  constructor(
    @InjectModel(LegalCase.name)
    private readonly caseModel: Model<CaseDocument>,
  ) {}

  private async generateCaseId() {
    let caseId: string;
    let exists: boolean;

    do {
      caseId = `MSA-${new Date().getFullYear()}-${randomUUID()
        .slice(0, 6)
        .toUpperCase()}`;

      exists = !!(await this.caseModel.exists({ caseId }));
    } while (exists);

    return caseId;
  }

  private serializeCase(item: any) {
    const data = item.toObject ? item.toObject() : item;
    const paidAmount = (data.payments || []).reduce(
      (total: number, payment: any) => total + Number(payment.amount || 0),
      0,
    );

    return {
      ...data,
      paidAmount,
      balance: Math.max(0, Number(data.totalFees || 0) - paidAmount),
    };
  }

  async create(dto: CreateCaseDto, adminId: string) {
    const created = await this.caseModel.create({
      ...dto,
      caseId: await this.generateCaseId(),
      createdBy: new Types.ObjectId(adminId),
      nextHearingDate: dto.nextHearingDate
        ? new Date(dto.nextHearingDate)
        : null,
    });

    return this.serializeCase(created);
  }

  async findAll(search?: string, status?: string) {
    const filter: any = {};

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search?.trim()) {
      filter.$or = [
        { clientName: { $regex: search, $options: 'i' } },
        { mobile: { $regex: search, $options: 'i' } },
        { caseNumber: { $regex: search, $options: 'i' } },
        { courtName: { $regex: search, $options: 'i' } },
        { caseId: { $regex: search, $options: 'i' } },
      ];
    }

    const cases = await this.caseModel
      .find(filter)
      .sort({ updatedAt: -1 })
      .lean();

    return cases.map((item) => this.serializeCase(item));
  }

  async findOne(id: string) {
    const item = await this.caseModel.findById(id);

    if (!item) {
      throw new NotFoundException('Case not found');
    }

    return this.serializeCase(item);
  }

  async update(id: string, dto: Partial<CreateCaseDto>) {
    const updated = await this.caseModel.findByIdAndUpdate(
      id,
      {
        ...dto,
        ...(dto.nextHearingDate !== undefined
          ? {
              nextHearingDate: dto.nextHearingDate
                ? new Date(dto.nextHearingDate)
                : null,
            }
          : {}),
      },
      { new: true, runValidators: true },
    );

    if (!updated) {
      throw new NotFoundException('Case not found');
    }

    return this.serializeCase(updated);
  }

  async addHearing(id: string, data: any) {
    const item = await this.caseModel.findById(id);

    if (!item) throw new NotFoundException('Case not found');

    item.hearings.push({
      ...data,
      date: new Date(data.date),
    } as any);

    item.nextHearingDate = data.status === 'Scheduled'
      ? new Date(data.date)
      : item.nextHearingDate;

    await item.save();
    return this.serializeCase(item);
  }

  async addPayment(id: string, data: any) {
    const item = await this.caseModel.findById(id);

    if (!item) throw new NotFoundException('Case not found');

    item.payments.push({
      ...data,
      paymentDate: data.paymentDate
        ? new Date(data.paymentDate)
        : new Date(),
    } as any);

    await item.save();
    return this.serializeCase(item);
  }

  async remove(id: string) {
    const deleted = await this.caseModel.findByIdAndDelete(id);

    if (!deleted) throw new NotFoundException('Case not found');

    return { message: 'Case deleted successfully' };
  }

  async getStatistics() {
    const cases = await this.caseModel.find().lean();

    const activeCases = cases.filter((item) =>
      ['New', 'Active', 'Pending', 'On Hold'].includes(item.status),
    ).length;

    const upcomingHearings = cases.filter(
      (item) =>
        item.nextHearingDate &&
        new Date(item.nextHearingDate) >= new Date() &&
        !['Closed', 'Disposed'].includes(item.status),
    ).length;

    let totalFees = 0;
    let totalPaid = 0;

    for (const item of cases) {
      totalFees += Number(item.totalFees || 0);
      totalPaid += (item.payments || []).reduce(
        (sum: number, payment: any) => sum + Number(payment.amount || 0),
        0,
      );
    }

    return {
      totalCases: cases.length,
      activeCases,
      upcomingHearings,
      totalFees,
      totalPaid,
      pendingFees: Math.max(0, totalFees - totalPaid),
    };
  }
}
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type CaseDocument = HydratedDocument<LegalCase>;

@Schema({ _id: false })
export class CaseParty {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true, default: '' })
  role: string;

  @Prop({ trim: true, default: '' })
  mobile: string;

  @Prop({ trim: true, default: '' })
  address: string;
}

export const CasePartySchema = SchemaFactory.createForClass(CaseParty);

@Schema({ _id: false })
export class Hearing {
  @Prop({ required: true })
  date: Date;

  @Prop({ trim: true, default: '' })
  purpose: string;

  @Prop({ trim: true, default: '' })
  remarks: string;

  @Prop({
    enum: ['Scheduled', 'Completed', 'Adjourned', 'Cancelled'],
    default: 'Scheduled',
  })
  status: string;
}

export const HearingSchema = SchemaFactory.createForClass(Hearing);

@Schema({ _id: false })
export class CasePayment {
  @Prop({ required: true, min: 0 })
  amount: number;

  @Prop({ required: true, default: Date.now })
  paymentDate: Date;

  @Prop({
    enum: ['Cash', 'UPI', 'Bank Transfer', 'Cheque', 'Other'],
    default: 'Other',
  })
  paymentMode: string;

  @Prop({ trim: true, default: '' })
  reference: string;

  @Prop({ trim: true, default: '' })
  notes: string;
}

export const CasePaymentSchema =
  SchemaFactory.createForClass(CasePayment);

@Schema({ timestamps: true })
export class LegalCase {
  @Prop({ required: true, unique: true, trim: true })
  caseId: string;

  @Prop({ required: true, trim: true })
  clientName: string;

  @Prop({ required: true, trim: true })
  mobile: string;

  @Prop({ trim: true, lowercase: true, default: '' })
  email: string;

  @Prop({ type: [CasePartySchema], default: [] })
  parties: CaseParty[];

  @Prop({ required: true, trim: true })
  caseNumber: string;

  @Prop({ required: true, trim: true })
  courtName: string;

  @Prop({ trim: true, default: '' })
  courtLocation: string;

  @Prop({ trim: true, default: '' })
  caseType: string;

  @Prop({ trim: true, default: '' })
  judgeName: string;

  @Prop({ trim: true, default: '' })
  advocateName: string;

  @Prop({
    enum: [
      'New',
      'Active',
      'Pending',
      'Disposed',
      'Closed',
      'On Hold',
    ],
    default: 'New',
  })
  status: string;

  @Prop({ type: Date, default: null })
  nextHearingDate: Date | null;

  @Prop({ type: [HearingSchema], default: [] })
  hearings: Hearing[];

  @Prop({ type: Number, min: 0, default: 0 })
  totalFees: number;

  @Prop({ type: [CasePaymentSchema], default: [] })
  payments: CasePayment[];

  @Prop({ trim: true, default: '' })
  notes: string;

  @Prop({ type: Types.ObjectId, ref: 'Admin', required: true })
  createdBy: Types.ObjectId;
}

export const LegalCaseSchema = SchemaFactory.createForClass(LegalCase);

LegalCaseSchema.index({
  clientName: 'text',
  caseNumber: 'text',
  courtName: 'text',
  mobile: 'text',
});
LegalCaseSchema.index({ status: 1, nextHearingDate: 1 });
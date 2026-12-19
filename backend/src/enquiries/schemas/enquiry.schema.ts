import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EnquiryDocument = HydratedDocument<Enquiry>;

export enum EnquiryStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  RESOLVED = 'resolved',
}

@Schema({ timestamps: true })
export class Enquiry {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true, default: '' })
  phone: string;

  @Prop({ lowercase: true, trim: true, default: '' })
  email: string;

  @Prop({ trim: true, default: '' })
  subject: string;

  @Prop({ required: true, trim: true })
  message: string;

  @Prop({
    enum: Object.values(EnquiryStatus),
    default: EnquiryStatus.NEW,
  })
  status: EnquiryStatus;
}

export const EnquirySchema = SchemaFactory.createForClass(Enquiry);
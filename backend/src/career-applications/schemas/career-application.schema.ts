
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CareerApplicationDocument =
  HydratedDocument<CareerApplication>;

@Schema({ timestamps: true })
export class CareerApplication {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true })
  dob: string;

  @Prop({ required: true, trim: true })
  phone: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  education: string;

  @Prop({ required: true, trim: true })
  experience: string;

  @Prop({ required: true, trim: true })
  message: string;

  // Cloudinary file details
  @Prop({ required: true })
  cvPublicId: string;

  @Prop({ required: true })
  cvOriginalName: string;

  @Prop({ required: true })
  cvMimeType: string;

  @Prop({ required: true })
  cvSize: number;

  @Prop({ default: 'raw' })
  cvResourceType: string;

  @Prop({
    default: 'new',
    enum: ['new', 'reviewed', 'shortlisted', 'rejected'],
  })
  status: string;
}

export const CareerApplicationSchema =
  SchemaFactory.createForClass(CareerApplication);

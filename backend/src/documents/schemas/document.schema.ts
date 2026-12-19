import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type StoredDocument = HydratedDocument<CaseFile>;

@Schema({ timestamps: true })
export class CaseFile {
  @Prop({ required: true, trim: true })
  originalName: string;

  @Prop({ required: true, unique: true })
  storedName: string;

  @Prop({ required: true })
  filePath: string;

  @Prop({ required: true })
  mimeType: string;

  @Prop({ required: true })
  size: number;

@Prop({
  type: String,
  enum: [
    'Pleadings',
    'Petitions',
    'Draft',
    'Order',
    'Judgment',
    'Orders & Judgments',
    'Notice',
    'Evidence',
    'Agreement',
    'Other',
  ],
  default: 'Other',
})
category: string;

  @Prop({ trim: true, default: '' })
  description: string;

@Prop({
  type: Types.ObjectId,
  ref: 'LegalCase',
  required: false,
  default: null,
})
caseId?: Types.ObjectId | null;

  @Prop({ type: Types.ObjectId, ref: 'Admin', required: true })
  uploadedBy: Types.ObjectId;
}

export const CaseFileSchema = SchemaFactory.createForClass(CaseFile);

CaseFileSchema.index({ caseId: 1, createdAt: -1 });
CaseFileSchema.index({ originalName: 'text', description: 'text' });

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type WebsiteVisitDocument =
  HydratedDocument<WebsiteVisit>;

@Schema({ timestamps: true })
export class WebsiteVisit {
  @Prop({ required: true, index: true })
  visitorId: string;

  @Prop({ required: true, trim: true, index: true })
  page: string;

  @Prop({ default: '' })
  referrer: string;
}

export const WebsiteVisitSchema =
  SchemaFactory.createForClass(WebsiteVisit);

WebsiteVisitSchema.index({ createdAt: -1 });
WebsiteVisitSchema.index({ visitorId: 1, createdAt: -1 });

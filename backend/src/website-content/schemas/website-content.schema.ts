import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type WebsiteContentDocument =
  HydratedDocument<WebsiteContent>;

export enum WebsiteContentType {
  ABOUT = 'about',
  PRACTICE_AREA = 'practice-area',
   EXPERTISE = 'expertise',
   COURTS = 'courts',
  TEAM = 'team',
  OFFICE = 'office',
  CASE_STATISTICS = 'case-statistics',
   BLOG = 'blog',
  MEDIA_EVENT = 'media-event',
    TESTIMONIAL = 'testimonial',
  ACHIEVEMENTS = 'achievements',
  PANEL = 'panel',
  FIRM_STATISTICS = 'firm-statistics',
   CAREER = 'career',
}

@Schema({ timestamps: true })
export class WebsiteContent {
  @Prop({
    required: true,
    enum: Object.values(WebsiteContentType),
    index: true,
  })
  type: WebsiteContentType;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  slug: string;

  @Prop({ type: Object, required: true })
  data: Record<string, any>;

  @Prop({ default: false, index: true })
  published: boolean;

  @Prop({ default: 0 })
  displayOrder: number;
}

export const WebsiteContentSchema =
  SchemaFactory.createForClass(WebsiteContent);

WebsiteContentSchema.index(
  { type: 1, slug: 1 },
  { unique: true },
);
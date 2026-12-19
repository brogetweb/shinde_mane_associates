import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsInt,
  Min,
} from 'class-validator';

import { WebsiteContentType } from '../schemas/website-content.schema.js';

export class CreateWebsiteContentDto {
  @IsEnum(WebsiteContentType)
  type: WebsiteContentType;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsObject()
  data: Record<string, any>;

  @IsOptional()
  @IsBoolean()
  published?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  displayOrder?: number;
}
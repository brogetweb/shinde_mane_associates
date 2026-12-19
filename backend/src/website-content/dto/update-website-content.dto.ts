import { PartialType } from '@nestjs/mapped-types';
import { CreateWebsiteContentDto } from './create-website-content.dto.js';

export class UpdateWebsiteContentDto extends PartialType(
  CreateWebsiteContentDto,
) {}
import { IsEnum } from 'class-validator';
import { EnquiryStatus } from '../schemas/enquiry.schema.js';

export class UpdateEnquiryStatusDto {
  @IsEnum(EnquiryStatus)
  status: EnquiryStatus;
}
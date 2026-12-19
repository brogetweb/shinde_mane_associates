import {
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class PartyDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  @IsString()
  mobile?: string;

  @IsOptional()
  @IsString()
  address?: string;
}

export class CreateCaseDto {
  @IsString()
  clientName: string;

  @IsString()
  mobile: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PartyDto)
  @IsOptional()
  parties?: PartyDto[];

  @IsString()
  caseNumber: string;

  @IsString()
  courtName: string;

  @IsOptional()
  @IsString()
  courtLocation?: string;

  @IsOptional()
  @IsString()
  caseType?: string;

  @IsOptional()
  @IsString()
  judgeName?: string;

  @IsOptional()
  @IsString()
  advocateName?: string;

  @IsOptional()
  @IsEnum(['New', 'Active', 'Pending', 'Disposed', 'Closed', 'On Hold'])
  status?: string;

  @IsOptional()
  @IsDateString()
  nextHearingDate?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  totalFees?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
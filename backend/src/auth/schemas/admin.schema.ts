import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AdminDocument = HydratedDocument<Admin>;

@Schema({ timestamps: true })
export class Admin {
  @Prop({
    type: String,
    required: true,
    trim: true,
  })
  name: string;

  @Prop({
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({
    type: String,
    required: true,
    select: false,
  })
  password: string;

  @Prop({
    type: Boolean,
    default: true,
  })
  active: boolean;

  // Password reset token hash
  @Prop({
    type: String,
    default: null,
    select: false,
  })
  resetTokenHash: string | null;

  // Password reset token expiry
  @Prop({
    type: Date,
    default: null,
    select: false,
  })
  resetTokenExpiresAt: Date | null;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
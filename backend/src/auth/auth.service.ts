import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  OnModuleInit,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';

import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as nodemailer from 'nodemailer';

import { Admin, AdminDocument } from './schemas/admin.schema.js';
import { LoginDto } from './dto/login.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    const name = this.configService.get<string>('ADMIN_NAME');
    const email = this.configService.get<string>('ADMIN_EMAIL');
    const password = this.configService.get<string>('ADMIN_PASSWORD');

    if (!name || !email || !password) {
      throw new Error(
        'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment variables',
      );
    }

    const existingAdmin = await this.adminModel.findOne({
      email: email.toLowerCase(),
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(password, 12);

      await this.adminModel.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        active: true,
      });

      console.log('Initial admin account created.');
    }
  }

  // LOGIN
  async login(dto: LoginDto) {
    const admin = await this.adminModel
      .findOne({ email: dto.email.toLowerCase() })
      .select('+password');

    if (!admin || !admin.active) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      admin.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      sub: admin._id.toString(),
      email: admin.email,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successful',
      accessToken,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    };
  }

  // CHANGE PASSWORD - Requires a valid login token
  async changePassword(
    authorization: string,
    dto: ChangePasswordDto,
  ) {
    const adminId = await this.getAdminIdFromToken(authorization);

    const admin = await this.adminModel
      .findById(adminId)
      .select('+password');

    if (!admin || !admin.active) {
      throw new UnauthorizedException('Admin account not found');
    }

    const passwordMatches = await bcrypt.compare(
      dto.currentPassword,
      admin.password,
    );

    if (!passwordMatches) {
      throw new BadRequestException('Current password is incorrect');
    }

    const samePassword = await bcrypt.compare(
      dto.newPassword,
      admin.password,
    );

    if (samePassword) {
      throw new BadRequestException(
        'New password must be different from the current password',
      );
    }

    admin.password = await bcrypt.hash(dto.newPassword, 12);

    await admin.save();

    return {
      message: 'Password changed successfully',
    };
  }

  // FORGOT PASSWORD


  // RESET PASSWORD
  async resetPassword(dto: ResetPasswordDto) {
    const resetTokenHash = crypto
      .createHash('sha256')
      .update(dto.token)
      .digest('hex');

    const admin = await this.adminModel
      .findOne({
        resetTokenHash,
        resetTokenExpiresAt: { $gt: new Date() },
        active: true,
      })
      .select('+password +resetTokenHash +resetTokenExpiresAt');

    if (!admin) {
      throw new BadRequestException(
        'Password reset link is invalid or has expired',
      );
    }

    admin.password = await bcrypt.hash(dto.newPassword, 12);

    // Make the token single-use.
    admin.resetTokenHash = null;
    admin.resetTokenExpiresAt = null;

    await admin.save();

    return {
      message: 'Password reset successfully. Please sign in with your new password.',
    };
  }

  // VERIFY LOGIN TOKEN
  private async getAdminIdFromToken(authorization: string) {
    if (!authorization || !authorization.startsWith('Bearer ')) {
      throw new UnauthorizedException('Authentication token is required');
    }

    const token = authorization.substring(7);

    try {
      const payload = await this.jwtService.verifyAsync(token);

      if (!payload.sub) {
        throw new UnauthorizedException('Invalid authentication token');
      }

      return payload.sub as string;
    } catch {
      throw new UnauthorizedException(
        'Invalid or expired authentication token',
      );
    }
  }

}
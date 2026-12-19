import {
  Injectable,
  UnauthorizedException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { Admin, AdminDocument } from './schemas/admin.schema.js';
import { LoginDto } from './dto/login.dto.js';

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
}
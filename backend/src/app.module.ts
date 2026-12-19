import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthModule } from './auth/auth.module.js';
import { WebsiteContentModule } from './website-content/website-content.module.js';
import { EnquiriesModule } from './enquiries/enquiries.module.js';
import { CareerApplicationsModule } from './career-applications/career-applications.module.js';
import { WebsiteVisitsModule } from './website-visits/website-visits.module.js';
import { UploadsModule } from './uploads/uploads.module.js';
import { CasesModule } from './cases/cases.module.js';
import { DocumentsModule } from './documents/documents.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
    }),

    AuthModule,
    WebsiteContentModule,
    EnquiriesModule,
    CareerApplicationsModule,
    WebsiteVisitsModule,
    UploadsModule,
    CasesModule,
    DocumentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { join } from 'path';

import { AppModule } from './app.module.js';

function collectAllowedOrigins(): string[] {
  const fromEnv = [
    process.env.FRONTEND_URL,
    process.env.ADMIN_WEB_URL,
    process.env.LEGAL_DASHBOARD_URL,
    process.env.CORS_ORIGINS,
  ]
    .flatMap((value) => (value || '').split(','))
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean);

  const localOrigins =
    process.env.NODE_ENV === 'production'
      ? []
      : [
          'http://localhost:5173',
          'http://localhost:5174',
          'http://localhost:5175',
        ];

  return [...new Set([...fromEnv, ...localOrigins])];
}

function isAllowedOrigin(origin: string, allowedOrigins: string[]): boolean {
  if (allowedOrigins.includes(origin)) {
    return true;
  }

  if (process.env.ALLOW_VERCEL_PREVIEWS === 'true') {
    return /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);
  }

  return false;
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix('api');

  app.use(
    helmet({
      crossOriginResourcePolicy: {
        policy: 'cross-origin',
      },
    }),
  );

  const allowedOrigins = collectAllowedOrigins();

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || isAllowedOrigin(origin, allowedOrigins)) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Shinde & Mane Associates API')
    .setDescription('Backend API for the Shinde & Mane Associates website')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.PORT) || 5000;

  await app.listen(port, '0.0.0.0');

  console.log(`Backend running on port ${port}`);
  console.log(`API documentation: /api/docs`);
  console.log(`Allowed CORS origins: ${allowedOrigins.join(', ') || '(none)'}`);
}

bootstrap();

import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.setGlobalPrefix('api');
app.useStaticAssets(resolve(import.meta.dirname, '../../web/dist'));
await app.listen(
  Number(process.env.PORT ?? 3100),
  process.env.HOST ?? '127.0.0.1',
);

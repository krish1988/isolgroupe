import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('ISOL_GROUPE_SERVER');
  const app = await NestFactory.create(AppModule);

  // Enable CORS for Next.js frontend
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  const port = process.env.PORT || 4000;
  await app.listen(port);

  logger.log('========================================================');
  logger.log('🏢 ISOL GROUPE - Backend API Server Started Successfully');
  logger.log(`📍 Address: 1 rue du raisin, 68330 Huningue`);
  logger.log(`📞 Phone: 09 62 31 65 40 | ✉️ contact@isolgroupe.fr`);
  logger.log(`🌐 Server URL: http://localhost:${port}/api`);
  logger.log(`🩺 Health check: http://localhost:${port}/api/health`);
  logger.log(`📝 Quotes API: http://localhost:${port}/api/quotes`);
  logger.log(`✉️ Contact API: http://localhost:${port}/api/contact`);
  logger.log(`🛠️ Services API: http://localhost:${port}/api/services`);
  logger.log('========================================================');
}

bootstrap();

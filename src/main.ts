import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Tambahkan baris ini agar frontend boleh akses backend
  app.enableCors({
    origin: ['http://localhost:3000'], // FE kamu
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.listen(process.env.PORT || 3232);
  console.log(`🚀 Server running on http://localhost:3232`);
}
bootstrap();

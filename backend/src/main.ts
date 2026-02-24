import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Food Delivery API')
    .setDescription(
      'REST API for a food delivery app — Order Management feature. ' +
      'Create orders, track status updates, and browse menu items.',
    )
    .setVersion('1.0')
    .addTag('Menu', 'Endpoints for browsing menu items')
    .addTag('Orders', 'Endpoints for creating and tracking orders')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Enable CORS for frontend
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

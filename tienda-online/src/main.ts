// Cargar .env ANTES de que se inicialice AppModule (TypeORM lee las env vars al arrancar)
import * as dotenv from 'dotenv';
dotenv.config();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ─── Validación global ───────────────────────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // ─── Documentación Swagger / Scalar ──────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Tienda Online API')
    .setDescription(
      'API REST para gestionar clientes, productos, categorías y órdenes de una tienda online.\n\n' +
        '**NestJS + TypeORM + MySQL (XAMPP)**',
    )
    .setVersion('1.0')
    .addTag('Clientes', 'Gestión de clientes')
    .addTag('Categorías', 'Gestión de categorías de productos')
    .addTag('Productos', 'Gestión de productos del catálogo')
    .addTag('Órdenes', 'Gestión de órdenes de compra')
    .addTag('Orden-Producto', 'Detalle de productos dentro de una orden')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Swagger UI disponible en /api-docs
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customSiteTitle: 'Tienda Online - API Docs',
  });

  // ─── Arranque ─────────────────────────────────────────────────────────────
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\n🚀  Servidor corriendo en:  http://localhost:${port}`);
  console.log(`📚  Documentación API en:   http://localhost:${port}/api-docs\n`);
}
bootstrap();

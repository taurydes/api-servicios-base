import * as express from 'express';
import { join } from 'path';
import { NestFactory, Reflector } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpResponseInterceptor } from './common/interceptors/HttpResponseInterceptor';
import { HttpExceptionFilter } from './common/exceptions/HttpExceptionFilter';
import * as dotenv from 'dotenv';
import { PermissionsGuard } from './auth/guards/permission.guard';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { JwtService } from '@nestjs/jwt';

dotenv.config();
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Aumentar el límite de tamaño del body a 10MB
  app.use(express.json({ limit: '100mb' }));
  app.use(express.urlencoded({ limit: '100mb', extended: true }));

  const uploadsDir = process.env.UPLOADS_PATH || 'uploads';
  const staticUrl = '/' + (uploadsDir.includes(':') ? 'uploads' : uploadsDir);
  app.use(staticUrl, express.static(uploadsDir));

  const config = new DocumentBuilder()
    .setTitle('Api-servicios')
    .setDescription('The api-servicios API description')
    .setVersion('1.0')
    .addTag('api-servicios')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory, {
    jsonDocumentUrl: 'swagger/json',
  });

  // Habilitar validaciones con class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Habilita la transformación automática
      whitelist: true,
    }),
  );

  // Habilitar transformación de objetos
  app.enableCors();

  // Interceptor global para respuestas
  app.useGlobalInterceptors(new HttpResponseInterceptor());

  // Manejo de excepciones global
  app.useGlobalFilters(new HttpExceptionFilter());
  // Registrar el Guard Globalmente
  const reflector = app.get(Reflector);
  app.useGlobalGuards(new JwtAuthGuard(app.get(JwtService), reflector));
 
  const permissionsGuard = app.get(PermissionsGuard);
  app.useGlobalGuards(permissionsGuard);
  
  await app.listen(process.env.PORT ?? 3000);
  Logger.log(`Listening at http://localhost:${process.env.PORT ?? 3000}/api`);
}
bootstrap();

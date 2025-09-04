import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { HttpResponseInterceptor } from './common/interceptors/HttpResponseInterceptor';
import { HttpExceptionFilter } from './common/exceptions/HttpExceptionFilter';
import { json, urlencoded } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Aumentar el límite de tamaño del body a 10MB
  app.use(json({ limit: '100mb' }));
  app.use(urlencoded({ limit: '100mb', extended: true }));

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

  await app.listen(process.env.PORT ?? 3000);
  Logger.log(`Listening at http://localhost:${process.env.PORT ?? 3000}/api`);
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação global de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('CMP2305 - Prova N1')
    .setDescription('API RESTful com NestJS para gerenciar Usuários, Perfis e Endereços')
    .setVersion('1.0')
    .addTag('profiles', 'Operações de Perfis')
    .addTag('users', 'Operações de Usuários')
    .addTag('addresses', 'Operações de Endereços')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3001);
  console.log('🚀 Aplicação rodando em: http://localhost:3001');
  console.log('📚 Swagger disponível em: http://localhost:3001/api/docs');
}
bootstrap();

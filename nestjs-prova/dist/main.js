"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('CMP2305 - Prova N1')
        .setDescription('API RESTful com NestJS para gerenciar Usuários, Perfis e Endereços')
        .setVersion('1.0')
        .addTag('profiles', 'Operações de Perfis')
        .addTag('users', 'Operações de Usuários')
        .addTag('addresses', 'Operações de Endereços')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(3001);
    console.log('🚀 Aplicação rodando em: http://localhost:3001');
    console.log('📚 Swagger disponível em: http://localhost:3001/api/docs');
}
bootstrap();
//# sourceMappingURL=main.js.map
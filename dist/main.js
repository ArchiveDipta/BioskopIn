"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const nestjs_zod_1 = require("nestjs-zod");
const swagger_1 = require("@nestjs/swagger");
global.WebSocket = require('ws');
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useGlobalPipes(new nestjs_zod_1.ZodValidationPipe());
    app.use('/api/docs', (_req, res, next) => {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        next();
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('BioskopIn API')
        .setDescription('Dokumentasi API untuk Sistem Tiket Bioskop')
        .setVersion('1.3')
        .addBearerAuth()
        .build();
    const document = (0, nestjs_zod_1.cleanupOpenApiDoc)(swagger_1.SwaggerModule.createDocument(app, config));
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map
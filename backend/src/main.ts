import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpExceptionFilter } from './common/filter/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors();

  app.useGlobalFilters(new HttpExceptionFilter());

  const configSwagger = new DocumentBuilder()
    .setTitle('Notes API')
    .setDescription('API REST for mangament note and categories')
    .setVersion('1.0')
    .addTag('Notes')
    .build();

  const doc = SwaggerModule.createDocument(app, configSwagger);
  SwaggerModule.setup('api/docs', app, doc);

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`
    Server is running on: http://localhost:${port}
    Documentation: http://localhost:${port}/api/docs
  `);
}
export default bootstrap();

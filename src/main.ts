import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*', // ou l'adresse spécifique de ton app, ex: 'http://localhost:19006'
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('POC POS Reporting Mobile App')
    .setDescription('The POC POS Reporting Mobile App API description')
    .setVersion('0.0.1')
    .addTag('POC POS Reporting')
    .addGlobalResponse({
      status: 500,
      description: 'Internal server error',
    })
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger-ui/index.html', app, documentFactory);

  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

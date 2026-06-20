import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  // Render fromService bare host verir → https:// ekle
  const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:5173'
  app.enableCors({
    origin: /^https?:\/\//.test(corsOrigin) ? corsOrigin : `https://${corsOrigin}`,
    allowedHeaders: ['content-type', 'x-api-key'],
  })

  // Swagger yalnız dev (prod yüzey azalt; openapi.json zaten repo'da)
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('fihrist API')
      .setDescription('fihrist REST sözleşmesi')
      .setVersion('1.0')
      .build()
    SwaggerModule.setup('api-docs', app, SwaggerModule.createDocument(app, config))
  }

  const port = Number(process.env.PORT ?? 3000)
  await app.listen(port, '0.0.0.0')
  console.log(`✅ fihrist API → :${port}`)
}

void bootstrap()

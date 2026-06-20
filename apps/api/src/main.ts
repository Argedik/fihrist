import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  app.enableCors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' })

  const config = new DocumentBuilder()
    .setTitle('fihrist API')
    .setDescription('fihrist REST sözleşmesi (auth yok)')
    .setVersion('1.0')
    .build()
  SwaggerModule.setup('api-docs', app, SwaggerModule.createDocument(app, config))

  const port = Number(process.env.PORT ?? 3000)
  await app.listen(port)
  console.log(`✅ fihrist API → http://localhost:${port}  (docs: /api-docs)`)
}

void bootstrap()

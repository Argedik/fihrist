// Code-first OpenAPI üreteci — DB'siz (Pool lazy). `nest build && node dist/openapi.js` ile koşulur
// (tsx DEĞİL: esbuild emitDecoratorMetadata üretmez → NestJS DI bozulur).

import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function main(): Promise<void> {
  const app = await NestFactory.create(AppModule, { logger: false })
  const config = new DocumentBuilder()
    .setTitle('fihrist API')
    .setDescription('fihrist REST sözleşmesi (auth yok)')
    .setVersion('1.0')
    .build()
  const doc = SwaggerModule.createDocument(app, config)
  // cwd = apps/api → ../../packages/contracts
  const out = resolve(process.cwd(), '../../packages/contracts/openapi.json')
  writeFileSync(out, `${JSON.stringify(doc, null, 2)}\n`)
  await app.close()
  console.log(`✅ openapi.json → ${out}`)
}

main().catch((err) => {
  console.error('❌ openapi hatası:', err)
  process.exit(1)
})

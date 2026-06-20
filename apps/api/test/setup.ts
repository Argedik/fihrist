// E2e yardımcıları — fihrist_test DB'sini garanti et + migrate, app fabrikası, reset+seed.

import type { INestApplication } from '@nestjs/common'
import { ValidationPipe } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { Client, Pool } from 'pg'
import { AppModule } from '../src/app.module'
import { seedDatabase } from '../src/db/seed'

const ADMIN_URL = 'postgres://fihrist:fihrist@localhost:5433/fihrist'
export const TEST_DB_URL =
  process.env.TEST_DATABASE_URL ?? 'postgres://fihrist:fihrist@localhost:5433/fihrist_test'

export async function ensureTestDb(): Promise<void> {
  const admin = new Client({ connectionString: ADMIN_URL })
  await admin.connect()
  const { rowCount } = await admin.query("SELECT 1 FROM pg_database WHERE datname = 'fihrist_test'")
  if (!rowCount) await admin.query('CREATE DATABASE fihrist_test')
  await admin.end()

  const pool = new Pool({ connectionString: TEST_DB_URL })
  await migrate(drizzle(pool), { migrationsFolder: './drizzle' })
  await pool.end()
}

export async function resetDb(): Promise<void> {
  const pool = new Pool({ connectionString: TEST_DB_URL })
  await seedDatabase(drizzle(pool))
  await pool.end()
}

export async function createTestApp(): Promise<INestApplication> {
  process.env.DATABASE_URL = TEST_DB_URL // ConfigModule .env'i ezmez → test DB kazanır
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile()
  const app = moduleRef.createNestApplication()
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  await app.init()
  return app
}

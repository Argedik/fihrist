// Standalone migrasyon koşucusu — drizzle/ altındaki sürümlü SQL'i uygular.

import 'dotenv/config'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { Pool } from 'pg'

async function main(): Promise<void> {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL })
  const db = drizzle(pool)
  await migrate(db, { migrationsFolder: './drizzle' })
  await pool.end()
  console.log('✅ migrate tamam')
}

main().catch((err) => {
  console.error('❌ migrate hatası:', err)
  process.exit(1)
})

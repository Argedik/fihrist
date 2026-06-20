import { Inject, Injectable } from '@nestjs/common'
import { eq } from 'drizzle-orm'
import { DRIZZLE, type DrizzleDB } from '../db/drizzle.module'
import { groups } from '../db/schema'

@Injectable()
export class GroupsRepository {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  findAll() {
    return this.db.select().from(groups).orderBy(groups.id)
  }

  async findByName(name: string) {
    const [row] = await this.db.select().from(groups).where(eq(groups.name, name))
    return row ?? null
  }

  async create(name: string) {
    const existing = await this.findByName(name)
    if (existing) return existing // idempotent — ad varsa mevcudu döner
    const [row] = await this.db.insert(groups).values({ name }).returning()
    return row
  }

  async rename(id: number, name: string) {
    const [row] = await this.db.update(groups).set({ name }).where(eq(groups.id, id)).returning()
    return row ?? null
  }

  async remove(id: number) {
    const [row] = await this.db.delete(groups).where(eq(groups.id, id)).returning({ id: groups.id })
    return row ?? null
  }
}

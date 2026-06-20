import { Inject, Injectable } from '@nestjs/common'
import { eq, inArray } from 'drizzle-orm'
import { DRIZZLE, type DrizzleDB } from '../db/drizzle.module'
import { contactGroups, contacts, groups, phones } from '../db/schema'
import type { ContactDto } from './dto/contact.dto'
import type { CreateContactDto } from './dto/create-contact.dto'

type Tx = Parameters<Parameters<DrizzleDB['transaction']>[0]>[0]
type ContactRow = { id: number; ad: string; soyad: string; email: string; note: string }
type PhoneRow = { contactId: number; label: string; number: string }
type LinkRow = { contactId: number; name: string }

@Injectable()
export class ContactsRepository {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  async findAll(): Promise<ContactDto[]> {
    const cs = await this.db.select().from(contacts).orderBy(contacts.id)
    if (!cs.length) return []
    const ids = cs.map((c) => c.id)
    const ph = await this.db
      .select()
      .from(phones)
      .where(inArray(phones.contactId, ids))
      .orderBy(phones.sort)
    const links = await this.db
      .select({ contactId: contactGroups.contactId, name: groups.name })
      .from(contactGroups)
      .innerJoin(groups, eq(groups.id, contactGroups.groupId))
      .where(inArray(contactGroups.contactId, ids))
    return cs.map((c) => this.assemble(c, ph, links))
  }

  async findOne(id: number): Promise<ContactDto | null> {
    const [c] = await this.db.select().from(contacts).where(eq(contacts.id, id))
    if (!c) return null
    const ph = await this.db
      .select()
      .from(phones)
      .where(eq(phones.contactId, id))
      .orderBy(phones.sort)
    const links = await this.db
      .select({ contactId: contactGroups.contactId, name: groups.name })
      .from(contactGroups)
      .innerJoin(groups, eq(groups.id, contactGroups.groupId))
      .where(eq(contactGroups.contactId, id))
    return this.assemble(c, ph, links)
  }

  async create(dto: CreateContactDto): Promise<ContactDto> {
    const id = await this.db.transaction(async (tx) => {
      const [row] = await tx
        .insert(contacts)
        .values(this.contactValues(dto))
        .returning({ id: contacts.id })
      await this.writeChildren(tx, row.id, dto)
      return row.id
    })
    return (await this.findOne(id)) as ContactDto
  }

  async update(id: number, dto: CreateContactDto): Promise<ContactDto | null> {
    const found = await this.db.transaction(async (tx) => {
      const [row] = await tx
        .update(contacts)
        .set(this.contactValues(dto))
        .where(eq(contacts.id, id))
        .returning({ id: contacts.id })
      if (!row) return false
      await this.writeChildren(tx, id, dto)
      return true
    })
    return found ? this.findOne(id) : null
  }

  async remove(id: number): Promise<boolean> {
    const [row] = await this.db
      .delete(contacts)
      .where(eq(contacts.id, id))
      .returning({ id: contacts.id })
    return !!row
  }

  private contactValues(dto: CreateContactDto) {
    return {
      ad: dto.ad.trim(),
      soyad: (dto.soyad ?? '').trim(),
      email: dto.email ?? '',
      note: dto.note ?? '',
    }
  }

  // phones + group-link replace (mevcut grup adları → id; bilinmeyen atlanır; boş numara elenir)
  private async writeChildren(tx: Tx, contactId: number, dto: CreateContactDto): Promise<void> {
    await tx.delete(phones).where(eq(phones.contactId, contactId))
    const ph = (dto.phones ?? [])
      .filter((p) => p.number.trim() !== '')
      .map((p, i) => ({ contactId, label: p.label, number: p.number, sort: i }))
    if (ph.length) await tx.insert(phones).values(ph)

    await tx.delete(contactGroups).where(eq(contactGroups.contactId, contactId))
    const names = dto.groups ?? []
    if (names.length) {
      const existing = await tx.select().from(groups).where(inArray(groups.name, names))
      if (existing.length) {
        await tx.insert(contactGroups).values(existing.map((g) => ({ contactId, groupId: g.id })))
      }
    }
  }

  private assemble(c: ContactRow, ph: PhoneRow[], links: LinkRow[]): ContactDto {
    return {
      id: c.id,
      ad: c.ad,
      soyad: c.soyad,
      email: c.email,
      note: c.note,
      phones: ph
        .filter((p) => p.contactId === c.id)
        .map((p) => ({ label: p.label, number: p.number })),
      groups: links.filter((l) => l.contactId === c.id).map((l) => l.name),
    }
  }
}

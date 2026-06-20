// Drizzle şema — PLAN.md §5. Normalize: groups string[] (web domain) ↔ m:n tablolar.

import { integer, pgTable, primaryKey, serial, text } from 'drizzle-orm/pg-core'

export const contacts = pgTable('contacts', {
  id: serial('id').primaryKey(),
  ad: text('ad').notNull(),
  soyad: text('soyad').notNull().default(''),
  email: text('email').notNull().default(''),
  note: text('note').notNull().default(''),
})

export const phones = pgTable('phones', {
  id: serial('id').primaryKey(),
  contactId: integer('contact_id')
    .notNull()
    .references(() => contacts.id, { onDelete: 'cascade' }),
  label: text('label').notNull(),
  number: text('number').notNull(),
  sort: integer('sort').notNull().default(0),
})

export const groups = pgTable('groups', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
})

// contact ↔ group m:n; composite PK çift-link engeli
export const contactGroups = pgTable(
  'contact_groups',
  {
    contactId: integer('contact_id')
      .notNull()
      .references(() => contacts.id, { onDelete: 'cascade' }),
    groupId: integer('group_id')
      .notNull()
      .references(() => groups.id, { onDelete: 'cascade' }),
  },
  (t) => [primaryKey({ columns: [t.contactId, t.groupId] })],
)

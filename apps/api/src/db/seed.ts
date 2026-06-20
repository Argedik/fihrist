// Seed — 27 kişi + 3 grup (normalize). id'ler serial (web seed'inin id'lerinden bağımsız); phones.sort korunur.
// truncate-then-insert → idempotent (yeniden çalıştırılabilir).

import 'dotenv/config'
import { sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { contactGroups, contacts, groups, phones } from './schema'

interface SeedContact {
  ad: string
  soyad: string
  phones: { label: string; number: string }[]
  email: string
  note: string
  groups: string[]
}

export const SEED_GROUPS = ['Aile', 'İş', 'Arkadaş']

export const SEED: SeedContact[] = [
  {
    ad: 'Ahmet',
    soyad: 'Yılmaz',
    phones: [
      { label: 'cep', number: '0532 214 88 90' },
      { label: 'ev', number: '0212 455 12 03' },
    ],
    email: 'ahmet.yilmaz@mail.com',
    note: 'Apartman yöneticisi.',
    groups: ['Aile'],
  },
  {
    ad: 'Ayşe',
    soyad: 'Demir',
    phones: [
      { label: 'cep', number: '0533 902 41 17' },
      { label: 'iş', number: '0216 330 70 22' },
    ],
    email: 'ayse.demir@firma.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Aslı',
    soyad: 'Korkmaz',
    phones: [{ label: 'cep', number: '0544 218 60 73' }],
    email: 'asli.korkmaz@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Ali',
    soyad: 'Vural',
    phones: [
      { label: 'cep', number: '0531 470 95 12' },
      { label: 'iş', number: '0212 611 38 40' },
    ],
    email: 'ali.vural@firma.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Arda',
    soyad: 'Güneş',
    phones: [{ label: 'cep', number: '0506 332 18 77' }],
    email: '',
    note: 'Komşu.',
    groups: ['Aile'],
  },
  {
    ad: 'Burak',
    soyad: 'Öztürk',
    phones: [
      { label: 'cep', number: '0541 678 23 44' },
      { label: 'iş', number: '0212 244 90 10' },
    ],
    email: 'burak@studyo.co',
    note: 'Logo revizyonu bekliyor.',
    groups: ['İş', 'Arkadaş'],
  },
  {
    ad: 'Berk',
    soyad: 'Aktaş',
    phones: [{ label: 'cep', number: '0539 805 24 61' }],
    email: 'berk.aktas@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Bora',
    soyad: 'Tunç',
    phones: [
      { label: 'cep', number: '0543 119 76 30' },
      { label: 'ev', number: '0312 287 55 14' },
    ],
    email: 'bora.tunc@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Cem',
    soyad: 'Doğan',
    phones: [
      { label: 'cep', number: '0537 642 09 88' },
      { label: 'iş', number: '0216 478 21 90' },
    ],
    email: 'cem.dogan@firma.com',
    note: 'Sözleşme yenileme.',
    groups: ['İş'],
  },
  {
    ad: 'Ceren',
    soyad: 'Erdoğan',
    phones: [{ label: 'cep', number: '0505 271 63 42' }],
    email: 'ceren.erdogan@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Çağla',
    soyad: 'Şahin',
    phones: [{ label: 'cep', number: '0536 145 77 81' }],
    email: 'cagla.sahin@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Defne',
    soyad: 'Bulut',
    phones: [{ label: 'cep', number: '0532 908 17 25' }],
    email: 'defne.bulut@mail.com',
    note: '',
    groups: ['Arkadaş', 'Aile'],
  },
  {
    ad: 'Deniz',
    soyad: 'Kaya',
    phones: [{ label: 'cep', number: '0505 320 64 19' }],
    email: '',
    note: 'Üniversiteden.',
    groups: ['Arkadaş', 'Aile'],
  },
  {
    ad: 'Doruk',
    soyad: 'Aksoy',
    phones: [{ label: 'cep', number: '0541 356 82 09' }],
    email: '',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Elif',
    soyad: 'Çelik',
    phones: [
      { label: 'cep', number: '0538 771 09 53' },
      { label: 'ev', number: '0312 419 88 27' },
    ],
    email: 'elif.celik@mail.com',
    note: '',
    groups: ['Aile'],
  },
  {
    ad: 'Ebru',
    soyad: 'Acar',
    phones: [
      { label: 'cep', number: '0538 224 71 60' },
      { label: 'iş', number: '0224 663 12 05' },
    ],
    email: 'ebru.acar@firma.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Emre',
    soyad: 'Çetin',
    phones: [{ label: 'cep', number: '0533 517 40 88' }],
    email: 'emre.cetin@mail.com',
    note: 'Halı saha cuma 20:00.',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Eren',
    soyad: 'Polat',
    phones: [{ label: 'cep', number: '0507 740 96 33' }],
    email: '',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'İlknur',
    soyad: 'Aydın',
    phones: [{ label: 'cep', number: '0542 286 33 70' }],
    email: 'ilknur.aydin@kurum.gov.tr',
    note: 'Pazartesi ara.',
    groups: ['İş'],
  },
  {
    ad: 'Kerem',
    soyad: 'Şimşek',
    phones: [
      { label: 'cep', number: '0536 661 28 04' },
      { label: 'iş', number: '0212 559 70 18' },
    ],
    email: 'kerem.simsek@firma.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Mehmet',
    soyad: 'Şen',
    phones: [
      { label: 'cep', number: '0535 660 12 48' },
      { label: 'iş', number: '0224 271 55 60' },
    ],
    email: 'mehmet.sen@firma.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Murat',
    soyad: 'Koç',
    phones: [{ label: 'cep', number: '0505 413 90 27' }],
    email: '',
    note: '',
    groups: ['Aile'],
  },
  {
    ad: 'Nazlı',
    soyad: 'Taş',
    phones: [{ label: 'cep', number: '0539 178 65 41' }],
    email: 'nazli.tas@mail.com',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Onur',
    soyad: 'Kılıç',
    phones: [{ label: 'cep', number: '0543 820 36 79' }],
    email: 'onur.kilic@mail.com',
    note: '',
    groups: ['İş'],
  },
  {
    ad: 'Selin',
    soyad: 'Yıldız',
    phones: [{ label: 'cep', number: '0507 884 26 95' }],
    email: 'selin.yildiz@mail.com',
    note: 'Doğum günü 14 Mart.',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Tolga',
    soyad: 'Avcı',
    phones: [{ label: 'cep', number: '0537 295 71 60' }],
    email: '',
    note: '',
    groups: ['Arkadaş'],
  },
  {
    ad: 'Zeynep',
    soyad: 'Arslan',
    phones: [
      { label: 'cep', number: '0530 512 47 88' },
      { label: 'ev', number: '0232 367 21 09' },
    ],
    email: 'zeynep.arslan@mail.com',
    note: '',
    groups: ['Aile'],
  },
]

export async function seedDatabase(db: ReturnType<typeof drizzle>): Promise<void> {
  await db.execute(
    sql`TRUNCATE TABLE contacts, phones, groups, contact_groups RESTART IDENTITY CASCADE`,
  )
  const gRows = await db
    .insert(groups)
    .values(SEED_GROUPS.map((name) => ({ name })))
    .returning()
  const gid = new Map(gRows.map((g) => [g.name, g.id]))

  for (const c of SEED) {
    const [row] = await db
      .insert(contacts)
      .values({ ad: c.ad, soyad: c.soyad, email: c.email, note: c.note })
      .returning({ id: contacts.id })
    const contactId = row.id
    const ph = c.phones
      .filter((p) => p.number.trim() !== '')
      .map((p, i) => ({ contactId, label: p.label, number: p.number, sort: i }))
    if (ph.length) await db.insert(phones).values(ph)
    const links = c.groups
      .map((name) => gid.get(name))
      .filter((id): id is number => id != null)
      .map((groupId) => ({ contactId, groupId }))
    if (links.length) await db.insert(contactGroups).values(links)
  }
}

async function main(): Promise<void> {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL })
  const db = drizzle(pool)
  await seedDatabase(db)
  await pool.end()
  console.log(`✅ seed: ${SEED.length} kişi + ${SEED_GROUPS.length} grup`)
}

// doğrudan çalıştırıldığında seed et (e2e import edip seedDatabase'i kullanır)
if (require.main === module) {
  main().catch((err) => {
    console.error('❌ seed hatası:', err)
    process.exit(1)
  })
}

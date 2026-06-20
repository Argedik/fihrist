import type { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { createTestApp, ensureTestDb, resetDb } from './setup'

describe('Groups (e2e)', () => {
  let app: INestApplication

  beforeAll(async () => {
    await ensureTestDb()
    app = await createTestApp()
  })
  afterAll(async () => {
    await app.close()
  })
  beforeEach(async () => {
    await resetDb()
  })

  const http = () => request(app.getHttpServer())
  const findGroup = async (name: string) => {
    const res = await http().get('/groups')
    return res.body.find((g: { name: string }) => g.name === name)
  }

  it('GET /groups → 3 grup (seed)', async () => {
    const res = await http().get('/groups').expect(200)
    expect(res.body.map((g: { name: string }) => g.name)).toEqual(['Aile', 'İş', 'Arkadaş'])
  })

  it('POST /groups → ekler; aynı ad idempotent (mevcudu döner)', async () => {
    const a = await http().post('/groups').send({ name: 'Spor' }).expect(201)
    const b = await http().post('/groups').send({ name: 'Spor' }).expect(201)
    expect(b.body.id).toBe(a.body.id)
  })

  it('PUT /groups/:id rename → kişilerin groups referansı OTOMATİK güncellenir (normalize)', async () => {
    const aile = await findGroup('Aile')
    await http().put(`/groups/${aile.id}`).send({ name: 'Ailem' }).expect(200)
    const contacts = await http().get('/contacts')
    const ahmet = contacts.body.find((c: { ad: string }) => c.ad === 'Ahmet')
    expect(ahmet.groups).toContain('Ailem')
    expect(ahmet.groups).not.toContain('Aile')
  })

  it('DELETE /groups/:id → kişiler korunur, sadece gruptan çıkar', async () => {
    const aile = await findGroup('Aile')
    await http().delete(`/groups/${aile.id}`).expect(204)
    const contacts = await http().get('/contacts')
    expect(contacts.body).toHaveLength(27) // kişiler silinmez
    const ahmet = contacts.body.find((c: { ad: string }) => c.ad === 'Ahmet')
    expect(ahmet.groups).not.toContain('Aile')
  })
})

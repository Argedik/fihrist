import type { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { createTestApp, ensureTestDb, resetDb } from './setup'

describe('Contacts (e2e)', () => {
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

  it('GET /contacts → 27 kişi (seed); groups adlarıyla + phones sıralı', async () => {
    const res = await http().get('/contacts').expect(200)
    expect(res.body).toHaveLength(27)
    const ahmet = res.body.find((c: { ad: string }) => c.ad === 'Ahmet')
    expect(ahmet.groups).toEqual(['Aile'])
    expect(ahmet.phones.map((p: { label: string }) => p.label)).toEqual(['cep', 'ev'])
    expect(ahmet.phones[0].number).toBe('0532 214 88 90')
  })

  it('POST /contacts → server id atar + grupları linkler', async () => {
    const res = await http()
      .post('/contacts')
      .send({
        ad: 'Test',
        soyad: 'Kişi',
        phones: [{ label: 'cep', number: '0500 000 00 00' }],
        groups: ['İş'],
      })
      .expect(201)
    expect(res.body.id).toBeGreaterThan(0)
    expect(res.body.groups).toEqual(['İş'])
    expect(res.body.phones).toHaveLength(1)
  })

  it('POST /contacts boş Ad → 400 (Ad zorunlu)', async () => {
    await http().post('/contacts').send({ ad: '   ' }).expect(400)
  })

  it('POST → boş telefon numarası elenir', async () => {
    const res = await http()
      .post('/contacts')
      .send({ ad: 'Boş', phones: [{ label: 'cep', number: '   ' }] })
      .expect(201)
    expect(res.body.phones).toHaveLength(0)
  })

  it('POST → bilinmeyen grup adı atlanır', async () => {
    const res = await http()
      .post('/contacts')
      .send({ ad: 'X', groups: ['Yok Böyle Grup'] })
      .expect(201)
    expect(res.body.groups).toEqual([])
  })

  it('PUT /contacts/:id → günceller (phones + groups replace)', async () => {
    const list = await http().get('/contacts')
    const id = list.body[0].id
    const res = await http()
      .put(`/contacts/${id}`)
      .send({
        ad: 'Değişti',
        soyad: 'Soyad',
        phones: [{ label: 'iş', number: '0212 000 00 00' }],
        groups: [],
      })
      .expect(200)
    expect(res.body.ad).toBe('Değişti')
    expect(res.body.phones).toEqual([{ label: 'iş', number: '0212 000 00 00' }])
    expect(res.body.groups).toEqual([])
  })

  it('DELETE /contacts/:id → 204, sonra güncelleme 404', async () => {
    const list = await http().get('/contacts')
    const id = list.body[0].id
    await http().delete(`/contacts/${id}`).expect(204)
    await http().put(`/contacts/${id}`).send({ ad: 'X' }).expect(404)
  })
})

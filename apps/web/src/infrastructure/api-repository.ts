// ApiRepository (D3) — REPO_MODE=api. Granüler REST (FAZ 5: okuma + yazma).

import type { DataRepository, SnapshotData } from '../application/ports'
import { API_URL } from '../config'
import type { Contact, DraftContact } from '../domain/types'

interface ApiGroup {
  id: number
  name: string
}

const JSON_HEADERS = { 'content-type': 'application/json' }

// API CreateContactDto gövdesi (id gönderilmez; server üretir/yok sayar)
function contactBody(c: DraftContact | Contact) {
  return {
    ad: c.ad,
    soyad: c.soyad,
    phones: c.phones,
    email: c.email,
    note: c.note,
    groups: c.groups,
  }
}

async function ensureOk(res: Response): Promise<Response> {
  if (!res.ok) throw new Error(`API ${res.status}`)
  return res
}

export class ApiRepository implements DataRepository {
  async load(): Promise<SnapshotData> {
    const [c, g] = await Promise.all([fetch(`${API_URL}/contacts`), fetch(`${API_URL}/groups`)])
    if (!c.ok || !g.ok) throw new Error(`API yükleme hatası (${c.status}/${g.status})`)
    const contacts = (await c.json()) as Contact[]
    const groups = ((await g.json()) as ApiGroup[]).map((x) => x.name)
    return { contacts, groups }
  }

  async createContact(draft: DraftContact): Promise<Contact> {
    const res = await ensureOk(
      await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: JSON_HEADERS,
        body: JSON.stringify(contactBody(draft)),
      }),
    )
    return (await res.json()) as Contact
  }

  async updateContact(id: number, draft: DraftContact): Promise<Contact> {
    const res = await ensureOk(
      await fetch(`${API_URL}/contacts/${id}`, {
        method: 'PUT',
        headers: JSON_HEADERS,
        body: JSON.stringify(contactBody(draft)),
      }),
    )
    return (await res.json()) as Contact
  }

  async deleteContact(id: number): Promise<void> {
    await ensureOk(await fetch(`${API_URL}/contacts/${id}`, { method: 'DELETE' }))
  }

  async restoreContact(contact: Contact): Promise<Contact> {
    return this.createContact(contact) // POST → yeni server id
  }

  async addGroup(name: string): Promise<void> {
    await ensureOk(
      await fetch(`${API_URL}/groups`, {
        method: 'POST',
        headers: JSON_HEADERS,
        body: JSON.stringify({ name }),
      }),
    )
  }

  async renameGroup(oldName: string, newName: string): Promise<void> {
    const id = await this.groupId(oldName)
    await ensureOk(
      await fetch(`${API_URL}/groups/${id}`, {
        method: 'PUT',
        headers: JSON_HEADERS,
        body: JSON.stringify({ name: newName }),
      }),
    )
  }

  async deleteGroup(name: string): Promise<void> {
    const id = await this.groupId(name)
    await ensureOk(await fetch(`${API_URL}/groups/${id}`, { method: 'DELETE' }))
  }

  // grup adı → id (web domain'i ad tutar; API id ile çalışır)
  private async groupId(name: string): Promise<number> {
    const res = await ensureOk(await fetch(`${API_URL}/groups`))
    const groups = (await res.json()) as ApiGroup[]
    const g = groups.find((x) => x.name === name)
    if (!g) throw new Error(`Grup bulunamadı: ${name}`)
    return g.id
  }
}

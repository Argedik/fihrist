// ApiRepository (D3) — REPO_MODE=api. Granüler REST (FAZ 5: okuma + yazma).
// Tipler orval-üretilen MODEL'lerden (contract-first drift-tespiti): API sözleşmesi değişip
// `pnpm --filter web gen:api` çalışınca tip uyumsuzluğu BURADA derleme hatası verir.
// (Üretilen client FONKSİYONLARI değil; repository port-adapter olarak fetch'i + grup ad→id'yi kendi orkestre eder.)
// HEADERS her isteğe paylaşılan-secret (x-api-key) ekler (deploy kapısı; local'de boş).

import type { DataRepository, SnapshotData } from '../application/ports'
import { API_URL } from '../config'
import type { Contact, DraftContact } from '../domain/types'
import { apiKeyHeader } from './api-fetch'
import type {
  ContactDto,
  CreateContactDto,
  CreateGroupDto,
  GroupDto,
  UpdateGroupDto,
} from './generated/model'

const HEADERS = { 'content-type': 'application/json', ...apiKeyHeader() }

// API CreateContactDto gövdesi (id gönderilmez; server üretir/yok sayar). Tip = sözleşme.
function contactBody(c: DraftContact | Contact): CreateContactDto {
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
    const [c, g] = await Promise.all([
      fetch(`${API_URL}/contacts`, { headers: HEADERS }),
      fetch(`${API_URL}/groups`, { headers: HEADERS }),
    ])
    if (!c.ok || !g.ok) throw new Error(`API yükleme hatası (${c.status}/${g.status})`)
    const contacts = (await c.json()) as ContactDto[]
    const groups = ((await g.json()) as GroupDto[]).map((x) => x.name)
    return { contacts, groups }
  }

  async createContact(draft: DraftContact): Promise<Contact> {
    const res = await ensureOk(
      await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify(contactBody(draft)),
      }),
    )
    return (await res.json()) as ContactDto
  }

  async updateContact(id: number, draft: DraftContact): Promise<Contact> {
    const res = await ensureOk(
      await fetch(`${API_URL}/contacts/${id}`, {
        method: 'PUT',
        headers: HEADERS,
        body: JSON.stringify(contactBody(draft)),
      }),
    )
    return (await res.json()) as ContactDto
  }

  async deleteContact(id: number): Promise<void> {
    await ensureOk(await fetch(`${API_URL}/contacts/${id}`, { method: 'DELETE', headers: HEADERS }))
  }

  async restoreContact(contact: Contact): Promise<Contact> {
    return this.createContact(contact) // POST → yeni server id
  }

  async addGroup(name: string): Promise<void> {
    await ensureOk(
      await fetch(`${API_URL}/groups`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ name } satisfies CreateGroupDto),
      }),
    )
  }

  async renameGroup(oldName: string, newName: string): Promise<void> {
    const id = await this.groupId(oldName)
    await ensureOk(
      await fetch(`${API_URL}/groups/${id}`, {
        method: 'PUT',
        headers: HEADERS,
        body: JSON.stringify({ name: newName } satisfies UpdateGroupDto),
      }),
    )
  }

  async deleteGroup(name: string): Promise<void> {
    const id = await this.groupId(name)
    await ensureOk(await fetch(`${API_URL}/groups/${id}`, { method: 'DELETE', headers: HEADERS }))
  }

  // grup adı → id (web domain'i ad tutar; API id ile çalışır)
  private async groupId(name: string): Promise<number> {
    const res = await ensureOk(await fetch(`${API_URL}/groups`, { headers: HEADERS }))
    const groups = (await res.json()) as GroupDto[]
    const g = groups.find((x) => x.name === name)
    if (!g) throw new Error(`Grup bulunamadı: ${name}`)
    return g.id
  }
}

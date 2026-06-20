// ApiRepository (D3) — REPO_MODE=api. FAZ 3: salt-okunur (load). Yazma-swap → FAZ 5.

import type { DataRepository, SnapshotData } from '../application/ports'
import { API_URL } from '../config'
import type { Contact } from '../domain/types'

interface ApiGroup {
  id: number
  name: string
}

export class ApiRepository implements DataRepository {
  // GET /contacts + GET /groups → SnapshotData (gruplar adlara map; API zaten contact.groups'u ad olarak döner)
  async load(): Promise<SnapshotData> {
    const [contactsRes, groupsRes] = await Promise.all([
      fetch(`${API_URL}/contacts`),
      fetch(`${API_URL}/groups`),
    ])
    if (!contactsRes.ok || !groupsRes.ok) {
      throw new Error(`API yükleme hatası (${contactsRes.status}/${groupsRes.status})`)
    }
    const contacts = (await contactsRes.json()) as Contact[]
    const groups = ((await groupsRes.json()) as ApiGroup[]).map((g) => g.name)
    return { contacts, groups }
  }

  persist(): Promise<void> {
    // FAZ 3 api-modu salt-okunur; yazma (granüler port + server-id uzlaştırma) FAZ 5 (REPO_MODE swap).
    return Promise.reject(new Error('api-modu su an salt-okunur (yazma FAZ 5).'))
  }
}

// Uygulama portu — kalıcılık seam'i (D3 repository-swap). Granüler (FAZ 5 write-swap).
// Local: read-modify-write localStorage. Api: REST. Mutasyonlar entity döner (id local: nextId / api: server).

import type { Contact, DraftContact } from '../domain/types'

export interface SnapshotData {
  contacts: Contact[]
  groups: string[]
}

export interface DataRepository {
  load(): Promise<SnapshotData>
  createContact(draft: DraftContact): Promise<Contact>
  updateContact(id: number, draft: DraftContact): Promise<Contact>
  deleteContact(id: number): Promise<void>
  restoreContact(contact: Contact): Promise<Contact> // undo (local: aynı id; api: yeni id)
  addGroup(name: string): Promise<void>
  renameGroup(oldName: string, newName: string): Promise<void>
  deleteGroup(name: string): Promise<void>
}

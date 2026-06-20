// v1 varsayılan repo — localStorage. Granüler (FAZ 5): her op read-modify-write; domain use-case'leriyle.
// Boş/bozuksa seed'e düşer (27 kişi + 3 grup).

import type { DataRepository, SnapshotData } from '../application/ports'
import {
  addGroup,
  deleteContact,
  deleteGroup,
  renameGroup,
  saveContact,
} from '../application/use-cases'
import type { Contact, DraftContact } from '../domain/types'
import { VIRTUAL_ALL } from '../domain/types'
import { SEED_CONTACTS, SEED_GROUPS } from './seed'

const KEY = 'fihrist:data:v1'

export class LocalRepository implements DataRepository {
  private read(): SnapshotData {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const p = JSON.parse(raw) as Partial<SnapshotData>
        if (Array.isArray(p.contacts) && Array.isArray(p.groups)) {
          return { contacts: p.contacts, groups: p.groups }
        }
      }
    } catch {
      // bozuk veri → seed
    }
    return { contacts: structuredClone(SEED_CONTACTS), groups: structuredClone(SEED_GROUPS) }
  }

  private write(d: SnapshotData): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(d))
    } catch {
      // kota/private mode → sessiz geç
    }
  }

  async load(): Promise<SnapshotData> {
    return this.read()
  }

  async createContact(draft: DraftContact): Promise<Contact> {
    const s = this.read()
    const { contacts, contact } = saveContact(s.contacts, { ...draft, id: null })
    this.write({ ...s, contacts })
    return contact
  }

  async updateContact(id: number, draft: DraftContact): Promise<Contact> {
    const s = this.read()
    const { contacts, contact } = saveContact(s.contacts, { ...draft, id })
    this.write({ ...s, contacts })
    return contact
  }

  async deleteContact(id: number): Promise<void> {
    const s = this.read()
    const { contacts } = deleteContact(s.contacts, id)
    this.write({ ...s, contacts })
  }

  async restoreContact(contact: Contact): Promise<Contact> {
    const s = this.read()
    this.write({ ...s, contacts: [...s.contacts, contact] }) // id korunur
    return contact
  }

  async addGroup(name: string): Promise<void> {
    const s = this.read()
    this.write({ ...s, groups: addGroup(s.groups, name) })
  }

  async renameGroup(oldName: string, newName: string): Promise<void> {
    const s = this.read()
    const r = renameGroup(s.contacts, s.groups, VIRTUAL_ALL, oldName, newName)
    this.write({ contacts: r.contacts, groups: r.groups })
  }

  async deleteGroup(name: string): Promise<void> {
    const s = this.read()
    const r = deleteGroup(s.contacts, s.groups, VIRTUAL_ALL, name)
    this.write({ contacts: r.contacts, groups: r.groups })
  }
}

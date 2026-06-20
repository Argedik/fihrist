// v1 varsayılan repo — localStorage. Boş/bozuksa seed'e düşer (27 kişi + 3 grup).

import type { DataRepository, SnapshotData } from '../application/ports'
import { SEED_CONTACTS, SEED_GROUPS } from './seed'

const KEY = 'fihrist:data:v1'

export class LocalRepository implements DataRepository {
  async load(): Promise<SnapshotData> {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SnapshotData>
        if (Array.isArray(parsed.contacts) && Array.isArray(parsed.groups)) {
          return { contacts: parsed.contacts, groups: parsed.groups }
        }
      }
    } catch {
      // bozuk veri → seed'e düş
    }
    return { contacts: structuredClone(SEED_CONTACTS), groups: structuredClone(SEED_GROUPS) }
  }

  async persist(data: SnapshotData): Promise<void> {
    try {
      localStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      // kota dolu / private mode → v1'de sessiz geç
    }
  }
}

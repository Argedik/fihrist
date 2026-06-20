// Uygulama portu — kalıcılık seam'i (D3 repository-swap). v1 = Local; API turu = Api.

import type { Contact } from '../domain/types'

export interface SnapshotData {
  contacts: Contact[]
  groups: string[]
}

// Model B: reducer in-memory otorite; repo snapshot yükler/kalıcılaştırır.
// (Granüler ContactRepository/GroupRepository + TanStack Query, ApiRepository ile birlikte API turunda gelir.)
export interface DataRepository {
  load(): Promise<SnapshotData>
  persist(data: SnapshotData): Promise<void>
}

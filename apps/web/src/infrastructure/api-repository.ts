// ApiRepository — flag kapalı (D3). API turu (FAZ 3, apps/api) bağlanacak.
// v1'de REPO_MODE=local olduğu için örneklenmez; çağrılırsa açık hata verir.

import type { DataRepository, SnapshotData } from '../application/ports'

const DISABLED =
  'ApiRepository v1 turunda devre dışı (REPO_MODE=local). FAZ 3 (apps/api) bekleniyor.'

export class ApiRepository implements DataRepository {
  load(): Promise<SnapshotData> {
    throw new Error(DISABLED)
  }
  persist(): Promise<void> {
    throw new Error(DISABLED)
  }
}

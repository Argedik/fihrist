// REPO_MODE'a göre repo seçimi (D3 repository-swap). v1 = local.

import type { DataRepository } from '../application/ports'
import { REPO_MODE } from '../config'
import { ApiRepository } from './api-repository'
import { LocalRepository } from './local-repository'

export function createRepository(): DataRepository {
  return REPO_MODE === 'api' ? new ApiRepository() : new LocalRepository()
}

// Uygulama yapılandırması — cover (D10: in-app seçici YOK) + REPO_MODE (D3).

import { COVERS, type Cover } from './presentation/theme'

export type RepoMode = 'local' | 'api'

// Cover öncelik: ?cover=Bordo → VITE_COVER → varsayılan Cognac.
// In-app seçici yok (D10); URL/env yalnız kabul kriteri #3 (4 kapak × 2 tema) doğrulaması için.
function resolveCover(): Cover {
  let raw: string | null = null
  if (typeof window !== 'undefined') {
    raw = new URLSearchParams(window.location.search).get('cover')
  }
  if (!raw) raw = import.meta.env.VITE_COVER ?? null
  const found = COVERS.find((c) => c.toLowerCase() === (raw ?? '').toLowerCase())
  return found ?? 'Cognac'
}

export const COVER: Cover = resolveCover()

export const REPO_MODE: RepoMode = import.meta.env.VITE_REPO_MODE === 'api' ? 'api' : 'local'

// apps/api adresi (REPO_MODE=api). Dev varsayılanı 3100. Render fromService bare host verir → https:// ekle.
const withScheme = (u: string): string => (/^https?:\/\//.test(u) ? u : `https://${u}`)
export const API_URL: string = withScheme(import.meta.env.VITE_API_URL ?? 'http://localhost:3100')

// Paylaşılan-secret (deploy kapısı). Boşsa header gönderilmez (local/dev). NOT: bundle'da görünür.
export const API_SECRET: string = import.meta.env.VITE_API_SECRET ?? ''

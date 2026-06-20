// orval fetch client mutator'ı — API_URL prepend + paylaşılan-secret header + orval'in {status,data,headers} sarmalı.
// (ELLE yazılır; generated DEĞİL.)

import { API_SECRET, API_URL } from '../config'

// Paylaşılan-secret header'ı (deploy kapısı). Boşsa boş → local/dev'de gönderilmez.
export const apiKeyHeader = (): Record<string, string> =>
  API_SECRET ? { 'x-api-key': API_SECRET } : {}

export const apiFetch = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: { ...options?.headers, ...apiKeyHeader() },
  })
  const data = res.status === 204 ? undefined : await res.json().catch(() => undefined)
  return { status: res.status, data, headers: res.headers } as T
}

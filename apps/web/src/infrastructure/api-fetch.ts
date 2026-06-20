// orval fetch client mutator'ı — API_URL prepend + orval'in beklediği {status,data,headers} sarmalı.
// (ELLE yazılır; generated DEĞİL.)

import { API_URL } from '../config'

export const apiFetch = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(`${API_URL}${url}`, options)
  const data = res.status === 204 ? undefined : await res.json().catch(() => undefined)
  return { status: res.status, data, headers: res.headers } as T
}

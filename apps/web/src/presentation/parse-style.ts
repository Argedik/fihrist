// CSS bildirim string'ini React style objesine çevirir.
// Tasarım dinamik elemanlarda style STRING üretir (thumb/ribbon/dot/seal/chip) — React style string kabul etmez.
// İLK ':' ile böl: değerlerde virgül/parantez var (gradient, cubic-bezier) ama ':' yok → güvenli.

import type { CSSProperties } from 'react'

const toCamel = (prop: string): string =>
  prop.trim().replace(/-([a-z])/g, (_m, ch: string) => ch.toUpperCase())

export function parseStyle(css: string): CSSProperties {
  const out: Record<string, string> = {}
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':')
    if (i < 0) continue
    const prop = decl.slice(0, i).trim()
    const value = decl.slice(i + 1).trim()
    if (!prop || !value) continue
    out[prop.startsWith('--') ? prop : toCamel(prop)] = value
  }
  return out as CSSProperties
}

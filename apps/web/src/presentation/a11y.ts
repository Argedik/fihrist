// Görünmez a11y yardımcısı — div-button'larda Enter/Space ile aktivasyon (görsel değişmez, D8 korunur).

import type { KeyboardEvent } from 'react'

export function onActivate(fn: () => void) {
  return (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      fn()
    }
  }
}

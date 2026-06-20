// Kişi iş kuralları — saf. design satır 408-416, 486-491, 604-617.

import { cmp, letterOf } from './collation'
import type { Contact, DraftContact, DraftErrors } from './types'
import { VIRTUAL_ALL } from './types'

export function filterByGroup(contacts: Contact[], activeGroup: string): Contact[] {
  return activeGroup === VIRTUAL_ALL
    ? contacts
    : contacts.filter((c) => c.groups.includes(activeGroup))
}

export function sortContacts(arr: Contact[]): Contact[] {
  return arr.slice().sort((a, b) => cmp(a.ad, b.ad) || cmp(a.soyad, b.soyad))
}

// Aktif gruptaki ilk dolu harf (sıralı) — satır 412-415.
export function firstPresentLetter(contacts: Contact[], activeGroup: string): string {
  const arr = filterByGroup(contacts, activeGroup)
    .slice()
    .sort((a, b) => cmp(a.ad, b.ad))
  return arr.length ? letterOf(arr[0]) : 'A'
}

// Arama: ad+soyad (lowercase) VEYA telefon rakamları eşleşmesi — satır 607-611.
export function searchContacts(contacts: Contact[], query: string): Contact[] {
  const q = query.trim()
  const ql = q.toLowerCase()
  const qd = q.replace(/\D/g, '')
  return contacts.filter((c) => {
    const hay = `${c.ad} ${c.soyad}`.toLowerCase()
    const digits = c.phones
      .map((p) => p.number)
      .join('')
      .replace(/\D/g, '')
    return hay.includes(ql) || (qd !== '' && digits.includes(qd))
  })
}

// id = max(ids)+1 — satır 491.
export function nextId(contacts: Contact[]): number {
  return Math.max(0, ...contacts.map((c) => c.id)) + 1
}

// Doğrulama: ad.trim() boşsa hata — satır 488.
export function validateDraft(d: DraftContact): DraftErrors {
  const errors: DraftErrors = {}
  if (!d.ad.trim()) errors.ad = 'Ad alanı zorunludur.'
  return errors
}

// Temizleme: ad/soyad trim, boş numaralı telefon satırlarını ele, id ata — satır 489-491.
export function cleanDraft(d: DraftContact, contacts: Contact[]): Contact {
  return {
    id: d.id == null ? nextId(contacts) : d.id,
    ad: d.ad.trim(),
    soyad: d.soyad.trim(),
    phones: d.phones.filter((p) => p.number.trim() !== ''),
    email: d.email,
    note: d.note,
    groups: d.groups,
  }
}

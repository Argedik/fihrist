// Use-case'ler — saf snapshot dönüşümleri (domain'i mevcut veri üzerinde orkestre eder).
// Reducer bunlara delege eder; kalıcılık useFihrist'teki snapshot effect ile porttan akar.

import { cleanDraft } from '../domain/contacts'
import { removeGroupRefs, renameGroupRefs } from '../domain/groups'
import type { Contact, DraftContact } from '../domain/types'
import { VIRTUAL_ALL } from '../domain/types'

// Kaydet (yeni/düzenle). Oluşturulan/güncellenen Contact'ı DÖNER (selectedId + activeLetter navigasyonu için kritik).
export function saveContact(
  contacts: Contact[],
  draft: DraftContact,
): { contacts: Contact[]; contact: Contact } {
  const contact = cleanDraft(draft, contacts)
  const next =
    draft.id == null
      ? [...contacts, contact]
      : contacts.map((c) => (c.id === contact.id ? contact : c))
  return { contacts: next, contact }
}

// Sil (optimistik). Geri-al için index + çıkarılan kayıt döner — satır 504-509.
export function deleteContact(
  contacts: Contact[],
  id: number,
): { contacts: Contact[]; index: number; removed: Contact | null } {
  const index = contacts.findIndex((c) => c.id === id)
  const removed = index >= 0 ? contacts[index] : null
  return { contacts: contacts.filter((c) => c.id !== id), index, removed }
}

// Geri-al: aynı index'e geri ekle — satır 508.
export function restoreContact(contacts: Contact[], index: number, contact: Contact): Contact[] {
  const arr = contacts.slice()
  arr.splice(index, 0, contact)
  return arr
}

// Yeni grup (varsa eklemez) — satır 520.
export function addGroup(groups: string[], name: string): string[] {
  return groups.includes(name) ? groups : [...groups, name]
}

// Grup yeniden adlandır: groups + kişi referansları + activeGroup — satır 523-527.
export function renameGroup(
  contacts: Contact[],
  groups: string[],
  activeGroup: string,
  oldName: string,
  newName: string,
): { contacts: Contact[]; groups: string[]; activeGroup: string } {
  return {
    groups: groups.map((g) => (g === oldName ? newName : g)),
    contacts: renameGroupRefs(contacts, oldName, newName),
    activeGroup: activeGroup === oldName ? newName : activeGroup,
  }
}

// Grup sil: kişiler korunur (gruptan çıkar), activeGroup 'Tümü'ye düşer — satır 532-537.
export function deleteGroup(
  contacts: Contact[],
  groups: string[],
  activeGroup: string,
  name: string,
): { contacts: Contact[]; groups: string[]; activeGroup: string } {
  return {
    groups: groups.filter((g) => g !== name),
    contacts: removeGroupRefs(contacts, name),
    activeGroup: activeGroup === name ? VIRTUAL_ALL : activeGroup,
  }
}

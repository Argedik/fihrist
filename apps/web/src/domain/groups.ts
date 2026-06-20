// Grup referans güncellemeleri — saf. design satır 523-537.

import type { Contact } from './types'

// Yeniden adlandır: tüm kişilerin grup referanslarını güncelle — satır 525.
export function renameGroupRefs(contacts: Contact[], oldName: string, newName: string): Contact[] {
  return contacts.map((c) => ({
    ...c,
    groups: c.groups.map((g) => (g === oldName ? newName : g)),
  }))
}

// Sil: kişileri gruptan çıkar (kişi silinmez) — satır 535.
export function removeGroupRefs(contacts: Contact[], name: string): Contact[] {
  return contacts.map((c) => ({
    ...c,
    groups: c.groups.filter((g) => g !== name),
  }))
}

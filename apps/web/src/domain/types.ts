// Domain tipleri — design/fihrist.dc.html state.contacts / state.groups şeklinden birebir.

export type PhoneLabel = 'cep' | 'ev' | 'iş'

export interface Phone {
  label: PhoneLabel
  number: string
}

export interface Contact {
  id: number
  ad: string
  soyad: string
  phones: Phone[]
  email: string
  note: string
  groups: string[]
}

// Grup şu an düz string (state.groups: string[]). 'Tümü' sanal grup (filtre için, depolanmaz).
export type Group = string

export const VIRTUAL_ALL = 'Tümü'

// Form taslağı: id null = yeni kayıt. (openAdd / startEdit — satır 474-475)
export interface DraftContact {
  id: number | null
  ad: string
  soyad: string
  phones: Phone[]
  email: string
  note: string
  groups: string[]
}

export interface DraftErrors {
  ad?: string
}

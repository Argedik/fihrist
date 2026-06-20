// Türkçe sıralama & büyük harf — design satır 373, 394-405. KRİTİK, birebir.

export const TR = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'

// i → İ, ı → I, diğerleri toLocaleUpperCase('tr')
export function trUpper(s: string): string {
  return (s || '')
    .split('')
    .map((c) => (c === 'i' ? 'İ' : c === 'ı' ? 'I' : c.toLocaleUpperCase('tr')))
    .join('')
}

// TR dizinine göre karakter karşılaştırma
export function cmp(a: string, b: string): number {
  a = trUpper(a)
  b = trUpper(b)
  const n = Math.min(a.length, b.length)
  for (let i = 0; i < n; i++) {
    const ia = TR.indexOf(a[i])
    const ib = TR.indexOf(b[i])
    if (ia !== ib) {
      if (ia < 0 || ib < 0) return a[i] < b[i] ? -1 : 1
      return ia - ib
    }
  }
  return a.length - b.length
}

export function letterOf(c: { ad: string }): string {
  return trUpper(c.ad)[0] || '#'
}

export function initials(c: { ad: string; soyad: string }): string {
  return (trUpper(c.ad)[0] || '') + (trUpper(c.soyad)[0] || '')
}

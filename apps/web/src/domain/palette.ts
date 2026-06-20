// Grup renk paleti — design satır 374, 406. Grup index'ine göre döngüsel.

export const PALETTE = [
  '#a8584f',
  '#7d8a52',
  '#b58a32',
  '#5f728f',
  '#8a5f87',
  '#4f8a82',
  '#a86f3c',
  '#6b6f8a',
]

export function groupColor(groups: string[], name: string): string {
  const i = groups.indexOf(name)
  return PALETTE[(i < 0 ? 0 : i) % PALETTE.length]
}

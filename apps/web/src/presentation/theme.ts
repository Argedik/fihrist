// Tema token'ları — design satır 418-440'tan BİREBİR. Kapak (cover) + gündüz/gece → CSS değişkenleri.

export type Cover = 'Cognac' | 'Bordo' | 'Lacivert' | 'Yosun'
export const COVERS: Cover[] = ['Cognac', 'Bordo', 'Lacivert', 'Yosun']

interface CoverTokens {
  l: string
  d: string
  e: string
  rib: string
  ribD: string
}

const COVER_TOKENS: Record<Cover, CoverTokens> = {
  Cognac: { l: '#8a4a28', d: '#5c2f18', e: '#46230f', rib: '#b25b52', ribD: '#8a3f38' },
  Bordo: { l: '#6e2b2b', d: '#481919', e: '#341111', rib: '#c2a05a', ribD: '#9c7d3a' },
  Lacivert: { l: '#2c3a5a', d: '#1d2842', e: '#141d33', rib: '#c2a05a', ribD: '#9c7d3a' },
  Yosun: { l: '#34503a', d: '#26402c', e: '#1a2e1f', rib: '#c2a05a', ribD: '#9c7d3a' },
}

export type ThemeVars = Record<string, string>

export function buildTheme(cover: Cover, night: boolean): ThemeVars {
  const cv = COVER_TOKENS[cover] || COVER_TOKENS.Cognac
  const wood = night
    ? 'radial-gradient(58% 52% at 50% 40%, rgba(255,206,140,.16), rgba(255,206,140,0) 62%), radial-gradient(150% 110% at 50% -8%, #2a1d12, #120c06 60%, #090602 100%)'
    : 'radial-gradient(150% 110% at 50% -6%, #4d3924 0%, #2d2014 56%, #1c130b 100%)'
  return {
    '--leather': cv.l,
    '--leatherD': cv.d,
    '--leatherE': cv.e,
    '--ribbon': cv.rib,
    '--ribbonD': cv.ribD,
    '--wood': wood,
    '--paper': night ? '#e6d8b3' : '#f4e9cf',
    '--paper2': night ? '#d7c79c' : '#ead9b6',
    '--cardBg': night ? '#efe2bf' : '#faf2db',
    '--rule': night ? '#c2ac7d' : '#d4bf94',
    '--margin': night ? '#bd8472' : '#cf8d7d',
    '--ink': night ? '#322c22' : '#3a342a',
    '--inkSoft': night ? '#736853' : '#857a62',
    '--gold': night ? '#cba646' : '#a9842a',
    '--gold1': '#e8c96e',
    '--gold2': '#b08524',
    '--danger': night ? '#c25b54' : '#b14b44',
  }
}

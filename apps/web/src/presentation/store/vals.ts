// View-model üreticisi — design renderVals() (satır 544-711) BİREBİR aynası.
// Dinamik elemanlar için style STRING üretir (JSX'te parseStyle ile çözülür); layout objeleri CSSProperties.
// Event handler YOK — onlar useFihrist actions'tan gelir (id/name ile bağlanır).

import type { CSSProperties } from 'react'
import { initials, letterOf, TR } from '../../domain/collation'
import { filterByGroup, searchContacts, sortContacts } from '../../domain/contacts'
import { groupColor } from '../../domain/palette'
import type { Contact } from '../../domain/types'
import { VIRTUAL_ALL } from '../../domain/types'
import { buildTheme, type Cover } from '../theme'
import type { State } from './reducer'

export type RightMode = 'letter' | 'search' | 'groups'

export interface ThumbTab {
  letter: string
  style: string
}
export interface GroupRibbon {
  name: string
  count: number
  style: string
  chipStyle: string
  dotStyle: string
}
export interface EntryVM {
  id: number
  name: string
  phone: string
  label: string
  dotStyle: string
}
export interface SearchSection {
  letter: string
  items: EntryVM[]
}
export interface GroupCardVM {
  name: string
  count: number
  color: string
}
export interface DetailVM {
  initials: string
  name: string
  seal: string
  hasGroups: boolean
  groups: { name: string; style: string }[]
  phones: { label: string; number: string }[]
  hasEmail: boolean
  email: string
  hasNote: boolean
  note: string
}
export interface FormVM {
  title: string
  ad: string
  soyad: string
  email: string
  note: string
  adError: boolean
  adErrorText: string
  adInputStyle: string
  phoneRows: { label: string; number: string; canRemove: boolean }[]
  groupChips: { name: string; on: boolean; style: string; dotStyle: string }[]
}

export interface Vals {
  desk: CSSProperties
  book: CSSProperties
  pagesWrap: CSSProperties
  leftPage: CSSProperties
  rightPage: CSSProperties
  turnWrap: CSSProperties
  isWide: boolean
  isNarrow: boolean
  lampIcon: string
  hasQuery: boolean
  rightMode: RightMode
  isLetterMode: boolean
  isSearchMode: boolean
  isGroupsMode: boolean
  pageHeader: string
  pageSub: string
  bigLabel: string
  bigCount: string
  modeLink: string
  groupRibbons: GroupRibbon[]
  letterEntries: EntryVM[]
  letterEmpty: boolean
  searchSections: SearchSection[]
  searchEmpty: boolean
  groupCards: GroupCardVM[]
  showThumb: boolean
  thumbTabs: ThumbTab[]
  detail: DetailVM | null
  form: FormVM | null
  confirmBtnStyle: string
}

export function computeVals(s: State, cover: Cover): Vals {
  const night = s.theme === 'night'
  const inGroup = filterByGroup(s.contacts, s.activeGroup)
  const q = s.query.trim()

  // harf başına sayım (grup-filtreli)
  const countByLetter: Record<string, number> = {}
  for (const c of inGroup) {
    const L = letterOf(c)
    countByLetter[L] = (countByLetter[L] || 0) + 1
  }

  const rightMode: RightMode = s.mode === 'groups' ? 'groups' : q ? 'search' : 'letter'

  // thumb sekmeleri (satır 559-573)
  const thumbTabs: ThumbTab[] = TR.split('').map((L, i) => {
    const cnt = countByLetter[L] || 0
    const gild = i < 6
    const active = rightMode === 'letter' && L === s.activeLetter
    const weight = gild ? 2.2 : 1
    const minH = gild ? 30 : 15
    let bg: string
    let color: string
    let fw: number
    let border: string
    let shadow = 'none'
    let tx = '0'
    if (active) {
      bg = 'linear-gradient(90deg,var(--gold1),var(--gold2))'
      color = '#3a2a0c'
      fw = 800
      border = '1px solid var(--gold2)'
      shadow = '-3px 0 7px rgba(0,0,0,.22)'
      tx = '-5px'
    } else if (gild) {
      bg = 'linear-gradient(90deg,var(--gold1),var(--gold2))'
      color = '#4a3414'
      fw = 800
      border = '1px solid rgba(0,0,0,.12)'
    } else if (cnt > 0) {
      bg = 'var(--cardBg)'
      color = 'var(--ink)'
      fw = 700
      border = '1px solid var(--rule)'
    } else {
      bg = 'transparent'
      color = 'var(--inkSoft)'
      fw = 600
      border = '1px dashed var(--rule)'
    }
    const style = `flex:${weight.toFixed(2)} 1 0;min-height:${minH}px;display:flex;align-items:center;justify-content:center;font-family:'EB Garamond',serif;font-size:11.5px;font-weight:${fw};color:${color};background:${bg};border-top:${border};border-left:${border};border-bottom:${border};border-right:none;border-radius:4px 0 0 4px;cursor:pointer;user-select:none;transition:transform .12s,box-shadow .12s;transform:translateX(${tx});box-shadow:${shadow};opacity:${cnt > 0 || gild ? 1 : 0.6};`
    return { letter: L, style }
  })

  // grup ribbon'ları (satır 577-590)
  const ribBase =
    'display:flex;align-items:center;gap:10px;border:none;cursor:pointer;font-family:"EB Garamond",serif;font-size:16px;padding:9px 14px;border-radius:4px 16px 16px 4px;transition:all .12s;width:100%;'
  const chipBase =
    'flex-shrink:0;display:flex;align-items:center;gap:6px;border:none;cursor:pointer;font-family:"EB Garamond",serif;font-size:14px;padding:6px 13px;border-radius:20px;white-space:nowrap;'
  const ribList = [VIRTUAL_ALL, ...s.groups]
  const groupRibbons: GroupRibbon[] = ribList.map((g) => {
    const on = s.activeGroup === g
    const col = g === VIRTUAL_ALL ? 'var(--inkSoft)' : groupColor(s.groups, g)
    const cnt =
      g === VIRTUAL_ALL ? s.contacts.length : s.contacts.filter((c) => c.groups.includes(g)).length
    return {
      name: g,
      count: cnt,
      dotStyle: `width:10px;height:10px;border-radius:50%;flex-shrink:0;background:${col};box-shadow:${on ? '0 0 0 2px rgba(255,255,255,.5)' : 'none'};`,
      style:
        ribBase +
        (on
          ? `background:${g === VIRTUAL_ALL ? 'var(--ink)' : col};color:#faf2db;box-shadow:0 2px 6px rgba(0,0,0,.2);`
          : 'background:rgba(0,0,0,.04);color:var(--ink);'),
      chipStyle:
        chipBase +
        (on
          ? `background:${g === VIRTUAL_ALL ? 'var(--ink)' : col};color:#faf2db;`
          : 'background:rgba(0,0,0,.05);color:var(--ink);'),
    }
  })

  // satır girişleri (satır 593-602)
  const mkEntry = (c: Contact): EntryVM => {
    const p = c.phones[0] || { label: '', number: '—' }
    return {
      id: c.id,
      name: `${c.ad} ${c.soyad}`.trim(),
      phone: p.number || '—',
      label: p.label || '',
      dotStyle: `position:absolute;left:14px;top:50%;transform:translateY(-50%);width:9px;height:9px;border-radius:50%;background:${c.groups.length ? groupColor(s.groups, c.groups[0]) : 'transparent'};border:${c.groups.length ? 'none' : '1px solid var(--rule)'};`,
    }
  }
  const letterArr = sortContacts(inGroup.filter((c) => letterOf(c) === s.activeLetter))
  const letterEntries = letterArr.map(mkEntry)

  // arama (satır 605-617): aktif grup içinde
  let searchSections: SearchSection[] = []
  let searchEmpty = false
  if (rightMode === 'search') {
    const matches = searchContacts(inGroup, s.query)
    const sorted = sortContacts(matches)
    const map: Record<string, Contact[]> = {}
    for (const c of sorted) {
      const L = letterOf(c)
      if (!map[L]) map[L] = []
      map[L].push(c)
    }
    searchSections = TR.split('')
      .filter((L) => map[L])
      .map((L) => ({ letter: L, items: map[L].map(mkEntry) }))
    searchEmpty = matches.length === 0
  }

  // grup kartları (satır 620-623)
  const groupCards: GroupCardVM[] = s.groups.map((g) => ({
    name: g,
    count: s.contacts.filter((c) => c.groups.includes(g)).length,
    color: groupColor(s.groups, g),
  }))

  // detay (satır 626-638)
  const sel = s.contacts.find((c) => c.id === s.selectedId)
  let detail: DetailVM | null = null
  if (sel) {
    detail = {
      initials: initials(sel),
      name: `${sel.ad} ${sel.soyad}`.trim(),
      seal: `width:52px;height:52px;border-radius:50%;flex-shrink:0;background:${sel.groups.length ? groupColor(s.groups, sel.groups[0]) : 'var(--inkSoft)'};color:#faf2db;display:flex;align-items:center;justify-content:center;font-family:'Caveat',cursive;font-weight:700;font-size:24px;box-shadow:0 2px 5px rgba(0,0,0,.25);`,
      hasGroups: sel.groups.length > 0,
      groups: sel.groups.map((g) => ({
        name: g,
        style: `font-family:'EB Garamond',serif;font-size:13px;color:#faf2db;background:${groupColor(s.groups, g)};padding:3px 11px;border-radius:12px;`,
      })),
      phones: sel.phones.map((p) => ({ label: p.label, number: p.number })),
      hasEmail: !!sel.email,
      email: sel.email,
      hasNote: !!sel.note,
      note: sel.note,
    }
  }

  // form (satır 641-657)
  const d = s.draft
  let form: FormVM | null = null
  if (d) {
    const adErr = !!s.draftErrors.ad
    form = {
      title: d.id == null ? 'Yeni kayıt' : 'Düzenle',
      ad: d.ad,
      soyad: d.soyad,
      email: d.email,
      note: d.note,
      adError: adErr,
      adErrorText: s.draftErrors.ad || '',
      adInputStyle: `width:100%;border:none;border-bottom:1.5px solid ${adErr ? 'var(--danger)' : 'var(--ink)'};background:transparent;outline:none;font-family:'Caveat',cursive;font-size:26px;color:var(--ink);padding:3px 2px;`,
      phoneRows: d.phones.map((p) => ({
        label: p.label,
        number: p.number,
        canRemove: d.phones.length > 1,
      })),
      groupChips: s.groups.map((g) => {
        const on = d.groups.includes(g)
        const col = groupColor(s.groups, g)
        return {
          name: g,
          on,
          dotStyle: `width:9px;height:9px;border-radius:50%;background:${col};`,
          style: `display:flex;align-items:center;gap:7px;border:1px solid ${on ? col : 'var(--rule)'};cursor:pointer;font-family:'EB Garamond',serif;font-size:15px;padding:7px 13px;border-radius:18px;background:${on ? col : 'transparent'};color:${on ? '#faf2db' : 'var(--ink)'};`,
        }
      }),
    }
  }

  // başlıklar (satır 660-664)
  const activeCount = countByLetter[s.activeLetter] || 0
  let pageHeader: string
  let pageSub: string
  if (rightMode === 'groups') {
    pageHeader = 'Gruplar'
    pageSub = `${s.groups.length} grup`
  } else if (rightMode === 'search') {
    pageHeader = 'Arama'
    pageSub = `"${q}"`
  } else {
    pageHeader = s.activeLetter
    pageSub = `${activeCount} kayıt`
  }

  const isWide = s.isWide
  const theme = buildTheme(cover, night)

  // layout objeleri (satır 668-680)
  const deskBase: CSSProperties = {
    position: 'relative',
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isWide ? '34px' : '0',
    background: 'var(--wood)',
    backgroundColor: '#1c130b',
  }
  const desk = { ...deskBase, ...theme } as CSSProperties

  const book: CSSProperties = {
    position: 'relative',
    display: 'flex',
    width: isWide ? 'min(1060px, 100vw - 68px)' : '100vw',
    height: isWide ? 'min(700px, 92vh)' : '100vh',
    background: 'linear-gradient(160deg,var(--leather),var(--leatherD))',
    padding: isWide ? '14px' : '8px',
    borderRadius: isWide ? '7px 11px 11px 7px' : '0',
    boxShadow: night ? '0 40px 90px -24px rgba(0,0,0,.85)' : '0 40px 90px -28px rgba(0,0,0,.6)',
  }
  const pagesWrap: CSSProperties = {
    position: 'relative',
    display: 'flex',
    flex: 1,
    borderRadius: isWide ? '3px' : '0',
    overflow: 'hidden',
    boxShadow: `inset 0 0 0 1px ${night ? 'rgba(0,0,0,.3)' : 'rgba(0,0,0,.18)'}`,
  }
  const leftPage: CSSProperties = {
    position: 'relative',
    flex: '0 0 40%',
    display: 'flex',
    flexDirection: 'column',
    padding: '28px 30px 24px',
    background: 'linear-gradient(105deg,var(--paper),var(--paper2))',
    boxShadow: 'inset -22px 0 28px -22px rgba(0,0,0,.4)',
  }
  const rightPage: CSSProperties = {
    position: 'relative',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(255deg,var(--paper),var(--paper2))',
    boxShadow: isWide ? 'inset 22px 0 28px -22px rgba(0,0,0,.32)' : 'none',
    overflow: 'hidden',
  }
  const turnWrap: CSSProperties = {
    position: 'absolute',
    inset: 0,
    transformOrigin: 'left center',
    transform: s.turning ? 'rotateY(-34deg) translateX(-6px)' : 'rotateY(0) translateX(0)',
    opacity: s.turning ? 0.12 : 1,
    transition: 'transform .18s ease, opacity .18s ease',
  }

  return {
    desk,
    book,
    pagesWrap,
    leftPage,
    rightPage,
    turnWrap,
    isWide,
    isNarrow: !isWide,
    lampIcon: night ? '☾' : '☀',
    hasQuery: !!s.query,
    rightMode,
    isLetterMode: rightMode === 'letter',
    isSearchMode: rightMode === 'search',
    isGroupsMode: rightMode === 'groups',
    pageHeader,
    pageSub,
    bigLabel: rightMode === 'groups' ? 'G' : s.activeLetter,
    bigCount: rightMode === 'groups' ? `${s.groups.length} grup` : `${activeCount} kayıt`,
    modeLink: s.mode === 'groups' ? 'Kişilere dön' : 'Gruplar',
    groupRibbons,
    letterEntries,
    letterEmpty: rightMode === 'letter' && letterArr.length === 0,
    searchSections,
    searchEmpty,
    groupCards,
    showThumb: rightMode !== 'groups',
    thumbTabs,
    detail,
    form,
    confirmBtnStyle: `flex:1;border:none;font-family:'EB Garamond',serif;font-weight:600;font-size:15px;padding:11px;border-radius:7px;cursor:pointer;color:#fff;background:${s.confirm?.danger ? 'var(--danger)' : 'var(--gold)'};`,
  }
}

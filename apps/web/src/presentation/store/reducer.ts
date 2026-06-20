// State makinesi — design/fihrist.dc.html state (satır 336-340) + handler'ları (449-541) BİREBİR.
// Saf: yan etki yok (timer/toast/clipboard useFihrist'te). Closure yerine intent (serileştirilebilir).

import {
  addGroup,
  deleteContact,
  deleteGroup,
  renameGroup,
  restoreContact,
  saveContact,
} from '../../application/use-cases'
import { letterOf } from '../../domain/collation'
import { firstPresentLetter } from '../../domain/contacts'
import type { Contact, DraftContact, DraftErrors, PhoneLabel } from '../../domain/types'
import { VIRTUAL_ALL } from '../../domain/types'

export type Mode = 'contacts' | 'groups'
export type Theme = 'day' | 'night'

export type UndoIntent = { kind: 'restore-contact'; index: number; contact: Contact }
export type ConfirmIntent =
  | { kind: 'delete-contact'; id: number }
  | { kind: 'delete-group'; name: string }

export interface ToastState {
  msg: string
  undo?: UndoIntent
}
export interface ConfirmState {
  title: string
  body: string
  label: string
  danger: boolean
  intent: ConfirmIntent
}
export interface GroupDialogState {
  mode: 'new' | 'rename'
  value: string
  original: string | null
}

export interface State {
  mode: Mode
  theme: Theme
  query: string
  activeGroup: string
  activeLetter: string
  turning: boolean
  selectedId: number | null
  draft: DraftContact | null
  draftErrors: DraftErrors
  toast: ToastState | null
  confirm: ConfirmState | null
  groupDialog: GroupDialogState | null
  isWide: boolean
  groups: string[]
  contacts: Contact[]
}

export const initialState: State = {
  mode: 'contacts',
  theme: 'day',
  query: '',
  activeGroup: VIRTUAL_ALL,
  activeLetter: 'A',
  turning: false,
  selectedId: null,
  draft: null,
  draftErrors: {},
  toast: null,
  confirm: null,
  groupDialog: null,
  isWide: true,
  groups: [],
  contacts: [],
}

export type Action =
  | { type: 'HYDRATE'; contacts: Contact[]; groups: string[] }
  | { type: 'SET_WIDE'; isWide: boolean }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_MODE' }
  | { type: 'SET_QUERY'; query: string }
  | { type: 'CLEAR_SEARCH' }
  | { type: 'SET_GROUP'; group: string }
  | { type: 'BEGIN_TURN' }
  | { type: 'GO_LETTER'; letter: string }
  | { type: 'OPEN_DETAIL'; id: number }
  | { type: 'CLOSE_DETAIL' }
  | { type: 'OPEN_ADD' }
  | { type: 'START_EDIT'; contact: Contact }
  | { type: 'CANCEL_FORM' }
  | { type: 'SET_DRAFT_ERRORS'; errors: DraftErrors }
  | { type: 'PATCH_DRAFT'; patch: Partial<DraftContact> }
  | { type: 'UPDATE_PHONE'; index: number; field: 'label' | 'number'; value: string }
  | { type: 'ADD_PHONE' }
  | { type: 'REMOVE_PHONE'; index: number }
  | { type: 'TOGGLE_DRAFT_GROUP'; group: string }
  | { type: 'SAVE_FORM' }
  | { type: 'ASK_DELETE' }
  | { type: 'CONFIRM' }
  | { type: 'CLOSE_CONFIRM' }
  | { type: 'OPEN_NEW_GROUP' }
  | { type: 'OPEN_RENAME'; group: string }
  | { type: 'SET_GROUP_DIALOG_VALUE'; value: string }
  | { type: 'CLOSE_GROUP_DIALOG' }
  | { type: 'SAVE_GROUP_DIALOG' }
  | { type: 'ASK_DELETE_GROUP'; group: string }
  | { type: 'SHOW_TOAST'; msg: string; undo?: UndoIntent }
  | { type: 'HIDE_TOAST' }
  | { type: 'UNDO' }

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return {
        ...state,
        contacts: action.contacts,
        groups: action.groups,
        activeLetter: firstPresentLetter(action.contacts, state.activeGroup),
      }

    case 'SET_WIDE':
      return state.isWide === action.isWide ? state : { ...state, isWide: action.isWide }

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'night' ? 'day' : 'night' }

    case 'TOGGLE_MODE':
      return { ...state, mode: state.mode === 'groups' ? 'contacts' : 'groups', query: '' }

    case 'SET_QUERY':
      return { ...state, query: action.query }

    case 'CLEAR_SEARCH':
      return { ...state, query: '' }

    case 'SET_GROUP':
      return {
        ...state,
        activeGroup: action.group,
        query: '',
        activeLetter: firstPresentLetter(state.contacts, action.group),
      }

    case 'BEGIN_TURN':
      return { ...state, turning: true }

    case 'GO_LETTER':
      return { ...state, activeLetter: action.letter, turning: false, query: '', mode: 'contacts' }

    case 'OPEN_DETAIL':
      return { ...state, selectedId: action.id }

    case 'CLOSE_DETAIL':
      return { ...state, selectedId: null }

    case 'OPEN_ADD':
      return {
        ...state,
        draft: {
          id: null,
          ad: '',
          soyad: '',
          phones: [{ label: 'cep', number: '' }],
          email: '',
          note: '',
          groups: [],
        },
        draftErrors: {},
        selectedId: null,
      }

    case 'START_EDIT':
      return {
        ...state,
        draft: structuredClone(action.contact) as DraftContact,
        draftErrors: {},
        selectedId: null,
      }

    case 'CANCEL_FORM':
      return { ...state, draft: null }

    case 'SET_DRAFT_ERRORS':
      return { ...state, draftErrors: action.errors }

    case 'PATCH_DRAFT':
      return state.draft ? { ...state, draft: { ...state.draft, ...action.patch } } : state

    case 'UPDATE_PHONE': {
      if (!state.draft) return state
      const phones = state.draft.phones.slice()
      const cur = phones[action.index]
      phones[action.index] =
        action.field === 'label'
          ? { ...cur, label: action.value as PhoneLabel }
          : { ...cur, number: action.value }
      return { ...state, draft: { ...state.draft, phones } }
    }

    case 'ADD_PHONE':
      return state.draft
        ? {
            ...state,
            draft: {
              ...state.draft,
              phones: [...state.draft.phones, { label: 'cep', number: '' }],
            },
          }
        : state

    case 'REMOVE_PHONE':
      return state.draft
        ? {
            ...state,
            draft: {
              ...state.draft,
              phones: state.draft.phones.filter((_, j) => j !== action.index),
            },
          }
        : state

    case 'TOGGLE_DRAFT_GROUP': {
      if (!state.draft) return state
      const has = state.draft.groups.includes(action.group)
      return {
        ...state,
        draft: {
          ...state.draft,
          groups: has
            ? state.draft.groups.filter((g) => g !== action.group)
            : [...state.draft.groups, action.group],
        },
      }
    }

    case 'SAVE_FORM': {
      if (!state.draft) return state
      const isNew = state.draft.id == null
      const { contacts, contact } = saveContact(state.contacts, state.draft)
      const base: State = {
        ...state,
        contacts,
        draft: null,
        draftErrors: {},
        selectedId: contact.id,
      }
      return isNew
        ? { ...base, activeLetter: letterOf(contact), query: '', mode: 'contacts' }
        : base
    }

    case 'ASK_DELETE': {
      const c = state.contacts.find((x) => x.id === state.selectedId)
      if (!c) return state
      return {
        ...state,
        confirm: {
          title: 'Kaydı sil?',
          body: `"${c.ad} ${c.soyad}" defterden silinecek. Geri alabilirsiniz.`,
          label: 'Sil',
          danger: true,
          intent: { kind: 'delete-contact', id: c.id },
        },
      }
    }

    case 'CONFIRM': {
      const cf = state.confirm
      if (!cf) return state
      if (cf.intent.kind === 'delete-contact') {
        const { contacts } = deleteContact(state.contacts, cf.intent.id)
        return { ...state, contacts, confirm: null, selectedId: null }
      }
      const r = deleteGroup(state.contacts, state.groups, state.activeGroup, cf.intent.name)
      return { ...state, ...r, confirm: null }
    }

    case 'CLOSE_CONFIRM':
      return { ...state, confirm: null }

    case 'OPEN_NEW_GROUP':
      return { ...state, groupDialog: { mode: 'new', value: '', original: null } }

    case 'OPEN_RENAME':
      return {
        ...state,
        groupDialog: { mode: 'rename', value: action.group, original: action.group },
      }

    case 'SET_GROUP_DIALOG_VALUE':
      return state.groupDialog
        ? { ...state, groupDialog: { ...state.groupDialog, value: action.value } }
        : state

    case 'CLOSE_GROUP_DIALOG':
      return { ...state, groupDialog: null }

    case 'SAVE_GROUP_DIALOG': {
      const gd = state.groupDialog
      if (!gd) return state
      const v = gd.value.trim()
      if (!v) return { ...state, groupDialog: null }
      if (gd.mode === 'new') {
        return { ...state, groups: addGroup(state.groups, v), groupDialog: null }
      }
      const r = renameGroup(state.contacts, state.groups, state.activeGroup, gd.original ?? '', v)
      return { ...state, ...r, groupDialog: null }
    }

    case 'ASK_DELETE_GROUP':
      return {
        ...state,
        confirm: {
          title: `"${action.group}" grubunu sil?`,
          body: 'Kişiler silinmez, sadece gruptan çıkarılır.',
          label: 'Sil',
          danger: true,
          intent: { kind: 'delete-group', name: action.group },
        },
      }

    case 'SHOW_TOAST':
      return { ...state, toast: { msg: action.msg, undo: action.undo } }

    case 'HIDE_TOAST':
      return { ...state, toast: null }

    case 'UNDO': {
      const undo = state.toast?.undo
      if (undo?.kind === 'restore-contact') {
        return {
          ...state,
          contacts: restoreContact(state.contacts, undo.index, undo.contact),
          toast: null,
        }
      }
      return state
    }

    default:
      return state
  }
}

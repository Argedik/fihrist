// Ana hook — reducer + repository (load/persist) + timer'lar (turning 175ms, toast 3600ms)
// + ResizeObserver (820px) + actions + memoized vals. Yan etkiler burada (reducer saf kalır).

import { useEffect, useMemo, useReducer, useRef } from 'react'
import { COVER, REPO_MODE } from '../../config'
import { validateDraft } from '../../domain/contacts'
import { createRepository } from '../../infrastructure/repository-factory'
import { initialState, reducer, type State, type UndoIntent } from './reducer'
import { computeVals, type Vals } from './vals'

const repo = createRepository()

export interface Actions {
  toggleTheme: () => void
  toggleMode: () => void
  onSearch: (value: string) => void
  clearSearch: () => void
  setGroup: (g: string) => void
  goLetter: (letter: string) => void
  openDetail: (id: number) => void
  closeDetail: () => void
  openAdd: () => void
  editSelected: () => void
  cancelForm: () => void
  onAd: (v: string) => void
  onSoyad: (v: string) => void
  onEmail: (v: string) => void
  onNote: (v: string) => void
  updatePhone: (index: number, field: 'label' | 'number', value: string) => void
  addPhone: () => void
  removePhone: (index: number) => void
  toggleDraftGroup: (g: string) => void
  saveForm: () => void
  askDelete: () => void
  confirmAction: () => void
  closeConfirm: () => void
  openNewGroup: () => void
  openRename: (g: string) => void
  onGroupDialogInput: (v: string) => void
  closeGroupDialog: () => void
  saveGroupDialog: () => void
  askDeleteGroup: (g: string) => void
  call: (number: string) => void
  copy: (text: string, msg: string) => void
  undo: () => void
}

export interface FihristStore {
  state: State
  vals: Vals
  actions: Actions
  deskRef: React.RefObject<HTMLDivElement | null>
  pageRef: React.RefObject<HTMLDivElement | null>
}

export function useFihrist(): FihristStore {
  const [state, dispatch] = useReducer(reducer, initialState)

  const deskRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const turnRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const toastRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hydrated = useRef(false)

  // mount: veriyi yükle (boşsa seed) → HYDRATE (satır 376-379)
  useEffect(() => {
    let alive = true
    repo.load().then((data) => {
      if (!alive) return
      hydrated.current = true
      dispatch({ type: 'HYDRATE', contacts: data.contacts, groups: data.groups })
    })
    return () => {
      alive = false
    }
  }, [])

  // veri değişince kalıcılaştır — yalnız HYDRATE sonrası (boş başlangıç yazılmaz; StrictMode güvenli).
  // api-modu FAZ 3'te salt-okunur: persist atlanır (yazma-swap FAZ 5). local-modu eskisi gibi.
  useEffect(() => {
    if (!hydrated.current || REPO_MODE === 'api') return
    void repo.persist({ contacts: state.contacts, groups: state.groups })
  }, [state.contacts, state.groups])

  // 820px responsive — desk genişliğini gözle (satır 380-388)
  useEffect(() => {
    const el = deskRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width
      dispatch({ type: 'SET_WIDE', isWide: w >= 820 })
    })
    ro.observe(el)
    dispatch({ type: 'SET_WIDE', isWide: el.clientWidth >= 820 })
    return () => ro.disconnect()
  }, [])

  // timer temizliği (satır 390)
  useEffect(
    () => () => {
      clearTimeout(turnRef.current)
      clearTimeout(toastRef.current)
    },
    [],
  )

  const showToast = (msg: string, undo?: UndoIntent) => {
    clearTimeout(toastRef.current)
    dispatch({ type: 'SHOW_TOAST', msg, undo })
    toastRef.current = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3600)
  }

  const actions: Actions = {
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    toggleMode: () => dispatch({ type: 'TOGGLE_MODE' }),
    onSearch: (value) => dispatch({ type: 'SET_QUERY', query: value }),
    clearSearch: () => dispatch({ type: 'CLEAR_SEARCH' }),
    setGroup: (g) => dispatch({ type: 'SET_GROUP', group: g }),
    goLetter: (letter) => {
      if (state.turning) return
      dispatch({ type: 'BEGIN_TURN' })
      clearTimeout(turnRef.current)
      turnRef.current = setTimeout(() => {
        dispatch({ type: 'GO_LETTER', letter })
        if (pageRef.current) pageRef.current.scrollTop = 0
      }, 175)
    },
    openDetail: (id) => dispatch({ type: 'OPEN_DETAIL', id }),
    closeDetail: () => dispatch({ type: 'CLOSE_DETAIL' }),
    openAdd: () => dispatch({ type: 'OPEN_ADD' }),
    editSelected: () => {
      const c = state.contacts.find((x) => x.id === state.selectedId)
      if (c) dispatch({ type: 'START_EDIT', contact: c })
    },
    cancelForm: () => dispatch({ type: 'CANCEL_FORM' }),
    onAd: (v) => dispatch({ type: 'PATCH_DRAFT', patch: { ad: v } }),
    onSoyad: (v) => dispatch({ type: 'PATCH_DRAFT', patch: { soyad: v } }),
    onEmail: (v) => dispatch({ type: 'PATCH_DRAFT', patch: { email: v } }),
    onNote: (v) => dispatch({ type: 'PATCH_DRAFT', patch: { note: v } }),
    updatePhone: (index, field, value) => dispatch({ type: 'UPDATE_PHONE', index, field, value }),
    addPhone: () => dispatch({ type: 'ADD_PHONE' }),
    removePhone: (index) => dispatch({ type: 'REMOVE_PHONE', index }),
    toggleDraftGroup: (g) => dispatch({ type: 'TOGGLE_DRAFT_GROUP', group: g }),
    saveForm: () => {
      const d = state.draft
      if (!d) return
      const errors = validateDraft(d)
      if (errors.ad) {
        dispatch({ type: 'SET_DRAFT_ERRORS', errors })
        return
      }
      const isNew = d.id == null
      dispatch({ type: 'SAVE_FORM' })
      showToast(isNew ? 'Kayıt eklendi' : 'Kaydedildi')
    },
    askDelete: () => dispatch({ type: 'ASK_DELETE' }),
    confirmAction: () => {
      const cf = state.confirm
      if (!cf) return
      if (cf.intent.kind === 'delete-contact') {
        const id = cf.intent.id
        const index = state.contacts.findIndex((c) => c.id === id)
        const removed = index >= 0 ? state.contacts[index] : null
        dispatch({ type: 'CONFIRM' })
        if (removed)
          showToast('Kayıt silindi', { kind: 'restore-contact', index, contact: removed })
      } else {
        dispatch({ type: 'CONFIRM' })
        showToast('Grup silindi')
      }
    },
    closeConfirm: () => dispatch({ type: 'CLOSE_CONFIRM' }),
    openNewGroup: () => dispatch({ type: 'OPEN_NEW_GROUP' }),
    openRename: (g) => dispatch({ type: 'OPEN_RENAME', group: g }),
    onGroupDialogInput: (v) => dispatch({ type: 'SET_GROUP_DIALOG_VALUE', value: v }),
    closeGroupDialog: () => dispatch({ type: 'CLOSE_GROUP_DIALOG' }),
    saveGroupDialog: () => {
      const gd = state.groupDialog
      if (!gd) return
      const v = gd.value.trim()
      if (!v) {
        dispatch({ type: 'CLOSE_GROUP_DIALOG' })
        return
      }
      const isNew = gd.mode === 'new'
      dispatch({ type: 'SAVE_GROUP_DIALOG' })
      showToast(isNew ? 'Grup eklendi' : 'Grup yeniden adlandırıldı')
    },
    askDeleteGroup: (g) => dispatch({ type: 'ASK_DELETE_GROUP', group: g }),
    call: (number) => showToast(`Aranıyor: ${number}`),
    copy: (text, msg) => {
      try {
        navigator.clipboard?.writeText(text)
      } catch {
        // clipboard erişimi yoksa sessiz geç
      }
      showToast(msg)
    },
    undo: () => {
      clearTimeout(toastRef.current)
      dispatch({ type: 'UNDO' })
    },
  }

  const vals = useMemo(() => computeVals(state, COVER), [state])

  return { state, vals, actions, deskRef, pageRef }
}

// Ana hook — reducer + repository (load + granüler mutasyonlar) + timer'lar + ResizeObserver (820px)
// + Escape + actions + memoized vals. Mutasyonlar await-then-apply (write-swap FAZ 5); reducer saf.

import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { COVER } from '../../config'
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
  retry: () => void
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
  const [reloadNonce, setReloadNonce] = useState(0)

  const deskRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const turnRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const toastRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  // mount/retry: veriyi yükle (boşsa seed) → HYDRATE; hata → error fazı
  // biome-ignore lint/correctness/useExhaustiveDependencies: reloadNonce retry tetikleyicisi (gövdede okunmaz, kasıtlı)
  useEffect(() => {
    let alive = true
    repo
      .load()
      .then((data) => {
        if (alive) dispatch({ type: 'HYDRATE', contacts: data.contacts, groups: data.groups })
      })
      .catch(() => {
        if (alive) dispatch({ type: 'LOAD_ERROR' })
      })
    return () => {
      alive = false
    }
  }, [reloadNonce])

  // 820px responsive — desk genişliğini gözle (phase→ready'de desk mount olunca kurulur)
  // biome-ignore lint/correctness/useExhaustiveDependencies: state.phase desk mount tetikleyicisi (kasıtlı)
  useEffect(() => {
    const el = deskRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver((entries) => {
      dispatch({ type: 'SET_WIDE', isWide: entries[0].contentRect.width >= 820 })
    })
    ro.observe(el)
    dispatch({ type: 'SET_WIDE', isWide: el.clientWidth >= 820 })
    return () => ro.disconnect()
  }, [state.phase])

  // timer temizliği
  useEffect(
    () => () => {
      clearTimeout(turnRef.current)
      clearTimeout(toastRef.current)
    },
    [],
  )

  // a11y: Escape → en üstteki overlay'i kapat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (state.groupDialog) dispatch({ type: 'CLOSE_GROUP_DIALOG' })
      else if (state.confirm) dispatch({ type: 'CLOSE_CONFIRM' })
      else if (state.draft) dispatch({ type: 'CANCEL_FORM' })
      else if (state.selectedId != null) dispatch({ type: 'CLOSE_DETAIL' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.groupDialog, state.confirm, state.draft, state.selectedId])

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

    saveForm: async () => {
      const d = state.draft
      if (!d) return
      const errors = validateDraft(d)
      if (errors.ad) {
        dispatch({ type: 'SET_DRAFT_ERRORS', errors })
        return
      }
      try {
        if (d.id == null) {
          const c = await repo.createContact(d)
          dispatch({ type: 'CONTACT_CREATED', contact: c })
          showToast('Kayıt eklendi')
        } else {
          const c = await repo.updateContact(d.id, d)
          dispatch({ type: 'CONTACT_UPDATED', contact: c })
          showToast('Kaydedildi')
        }
      } catch {
        showToast('İşlem başarısız')
      }
    },

    askDelete: () => dispatch({ type: 'ASK_DELETE' }),

    confirmAction: async () => {
      const cf = state.confirm
      if (!cf) return
      try {
        if (cf.intent.kind === 'delete-contact') {
          const id = cf.intent.id
          const index = state.contacts.findIndex((c) => c.id === id)
          const removed = index >= 0 ? state.contacts[index] : null
          await repo.deleteContact(id)
          dispatch({ type: 'CONTACT_REMOVED', id })
          if (removed)
            showToast('Kayıt silindi', { kind: 'restore-contact', index, contact: removed })
        } else {
          await repo.deleteGroup(cf.intent.name)
          dispatch({ type: 'GROUP_DELETED', name: cf.intent.name })
          showToast('Grup silindi')
        }
      } catch {
        dispatch({ type: 'CLOSE_CONFIRM' })
        showToast('İşlem başarısız')
      }
    },

    closeConfirm: () => dispatch({ type: 'CLOSE_CONFIRM' }),
    openNewGroup: () => dispatch({ type: 'OPEN_NEW_GROUP' }),
    openRename: (g) => dispatch({ type: 'OPEN_RENAME', group: g }),
    onGroupDialogInput: (v) => dispatch({ type: 'SET_GROUP_DIALOG_VALUE', value: v }),
    closeGroupDialog: () => dispatch({ type: 'CLOSE_GROUP_DIALOG' }),

    saveGroupDialog: async () => {
      const gd = state.groupDialog
      if (!gd) return
      const v = gd.value.trim()
      if (!v) {
        dispatch({ type: 'CLOSE_GROUP_DIALOG' })
        return
      }
      try {
        if (gd.mode === 'new') {
          await repo.addGroup(v)
          dispatch({ type: 'GROUP_ADDED', name: v })
          showToast('Grup eklendi')
        } else {
          await repo.renameGroup(gd.original ?? '', v)
          dispatch({ type: 'GROUP_RENAMED', oldName: gd.original ?? '', newName: v })
          showToast('Grup yeniden adlandırıldı')
        }
      } catch {
        dispatch({ type: 'CLOSE_GROUP_DIALOG' })
        showToast('İşlem başarısız')
      }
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

    undo: async () => {
      clearTimeout(toastRef.current)
      const undo = state.toast?.undo
      if (undo?.kind !== 'restore-contact') {
        dispatch({ type: 'HIDE_TOAST' })
        return
      }
      try {
        const c = await repo.restoreContact(undo.contact)
        dispatch({ type: 'CONTACT_RESTORED', contact: c, index: undo.index })
      } catch {
        showToast('Geri alınamadı')
      }
    },

    retry: () => {
      dispatch({ type: 'LOAD_START' })
      setReloadNonce((n) => n + 1)
    },
  }

  const vals = useMemo(() => computeVals(state, COVER), [state])

  return { state, vals, actions, deskRef, pageRef }
}

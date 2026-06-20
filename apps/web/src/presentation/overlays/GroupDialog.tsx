// Grup diyaloğu — design satır 310-322. "Yeni grup" / "Yeniden adlandır" + input.

import { useStore } from '../store/context'

export function GroupDialog() {
  const { state, actions } = useStore()
  const gd = state.groupDialog
  if (!gd) return null

  const title = gd.mode === 'new' ? 'Yeni grup' : 'Yeniden adlandır'

  return (
    <div
      onClick={actions.closeGroupDialog}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 60,
        background: 'rgba(20,14,7,.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px',
        animation: 'fih-fade .15s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--cardBg)',
          borderRadius: '6px',
          padding: '24px',
          width: '100%',
          maxWidth: '330px',
          boxShadow: '0 24px 50px -12px rgba(0,0,0,.55)',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 700,
            fontSize: '21px',
            color: 'var(--ink)',
            marginBottom: '16px',
          }}
        >
          {title}
        </div>
        <input
          // biome-ignore lint/a11y/noAutofocus: diyalog açılışında girişe odak (a11y/UX)
          autoFocus
          value={gd.value}
          onChange={(e) => actions.onGroupDialogInput(e.target.value)}
          placeholder="Grup adı"
          style={{
            width: '100%',
            border: 'none',
            borderBottom: '1.5px solid var(--ink)',
            background: 'transparent',
            outline: 'none',
            fontFamily: "'Caveat',cursive",
            fontSize: '24px',
            color: 'var(--ink)',
            padding: '4px 2px',
            marginBottom: '20px',
          }}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={actions.closeGroupDialog}
            style={{
              flex: 1,
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--ink)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '15px',
              padding: '11px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={actions.saveGroupDialog}
            style={{
              flex: 1,
              border: 'none',
              background: 'var(--gold)',
              color: '#3a2a0c',
              fontFamily: "'EB Garamond',serif",
              fontWeight: 600,
              fontSize: '15px',
              padding: '11px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  )
}

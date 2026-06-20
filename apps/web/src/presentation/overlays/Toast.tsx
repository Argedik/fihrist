// Toast — design satır 324-330. Alt-orta, fih-slip; opsiyonel "Geri al" aksiyonu (yalnız silme).

import { useStore } from '../store/context'

export function Toast() {
  const { state, actions } = useStore()
  const t = state.toast
  if (!t) return null

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: '30px',
        zIndex: 80,
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        background: 'var(--cardBg)',
        border: '1px solid var(--rule)',
        padding: '12px 18px',
        borderRadius: '7px',
        boxShadow: '0 14px 32px -8px rgba(0,0,0,.5)',
        animation: 'fih-slip .25s ease',
        transform: 'translateX(-50%)',
      }}
    >
      <span
        style={{
          fontFamily: "'EB Garamond',serif",
          fontSize: '15px',
          color: 'var(--ink)',
          whiteSpace: 'nowrap',
        }}
      >
        {t.msg}
      </span>
      {t.undo && (
        <button
          type="button"
          onClick={actions.undo}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--gold)',
            fontFamily: "'EB Garamond',serif",
            fontWeight: 600,
            fontSize: '15px',
            cursor: 'pointer',
            borderBottom: '1px solid var(--gold)',
            padding: '1px 0',
          }}
        >
          Geri al
        </button>
      )}
    </div>
  )
}

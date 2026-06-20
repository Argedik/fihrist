// Onay diyaloğu — design satır 296-308. Kayıt/grup silme onayı (danger → kırmızı aksiyon).

import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

export function ConfirmDialog() {
  const { vals, state, actions } = useStore()
  const c = state.confirm
  if (!c) return null

  return (
    <div
      onClick={actions.closeConfirm}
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
            marginBottom: '7px',
          }}
        >
          {c.title}
        </div>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: '15px',
            lineHeight: 1.45,
            color: 'var(--inkSoft)',
            marginBottom: '22px',
          }}
        >
          {c.body}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={actions.closeConfirm}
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
            data-testid="confirm-ok"
            onClick={actions.confirmAction}
            style={parseStyle(vals.confirmBtnStyle)}
          >
            {c.label}
          </button>
        </div>
      </div>
    </div>
  )
}

// Detay "fiş" kartı — design satır 195-243. Seal + ad + gruplar + telefon (Ara/Kopyala) + e-posta + not + Düzenle/Sil.

import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

export function DetailCard() {
  const { vals, actions } = useStore()
  const d = vals.detail
  if (!d) return null

  return (
    <div
      onClick={actions.closeDetail}
      data-testid="detail-backdrop"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 40,
        background: 'rgba(20,14,7,.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        animation: 'fih-fade .15s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fih-scroll"
        data-testid="detail-card"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '380px',
          maxHeight: '88vh',
          overflowY: 'auto',
          background: 'var(--cardBg)',
          borderRadius: '5px',
          boxShadow: '0 26px 60px -14px rgba(0,0,0,.6)',
          transform: 'rotate(-1.2deg)',
          animation: 'fih-pop .22s cubic-bezier(.2,.9,.3,1.2)',
          padding: '26px 24px 22px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background:
              'repeating-linear-gradient(90deg,var(--danger) 0 18px,transparent 18px 30px)',
            opacity: 0.5,
          }}
        />
        <button
          type="button"
          aria-label="Kapat"
          onClick={actions.closeDetail}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            border: 'none',
            background: 'transparent',
            color: 'var(--inkSoft)',
            fontSize: '22px',
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          ×
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '6px' }}>
          <div style={parseStyle(d.seal)}>{d.initials}</div>
          <div
            style={{
              fontFamily: "'Caveat',cursive",
              fontWeight: 700,
              fontSize: '34px',
              lineHeight: 0.95,
              color: 'var(--ink)',
            }}
          >
            {d.name}
          </div>
        </div>

        {d.hasGroups && (
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', marginTop: '12px' }}>
            {d.groups.map((g) => (
              <span key={g.name} style={parseStyle(g.style)}>
                {g.name}
              </span>
            ))}
          </div>
        )}

        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: '11px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--inkSoft)',
            margin: '22px 0 6px',
          }}
        >
          Telefon
        </div>
        {d.phones.map((p, i) => (
          <div
            key={`${p.label}-${i}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '9px 0',
              borderBottom: '1px solid var(--rule)',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: "'EB Garamond',serif",
                  fontStyle: 'italic',
                  fontSize: '12px',
                  color: 'var(--inkSoft)',
                }}
              >
                {p.label}
              </div>
              <div
                style={{ fontFamily: "'EB Garamond',serif", fontSize: '18px', color: 'var(--ink)' }}
              >
                {p.number}
              </div>
            </div>
            <button
              type="button"
              onClick={() => actions.call(p.number)}
              style={{
                border: 'none',
                background: 'var(--gold)',
                color: '#3a2a0c',
                fontFamily: "'EB Garamond',serif",
                fontWeight: 600,
                fontSize: '14px',
                padding: '7px 14px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Ara
            </button>
            <button
              type="button"
              onClick={() => actions.copy(p.number, 'Numara kopyalandı')}
              style={{
                border: '1px solid var(--rule)',
                background: 'transparent',
                color: 'var(--inkSoft)',
                fontFamily: "'EB Garamond',serif",
                fontSize: '14px',
                padding: '7px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Kopyala
            </button>
          </div>
        ))}

        {d.hasEmail && (
          <>
            <div
              style={{
                fontFamily: "'EB Garamond',serif",
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--inkSoft)',
                margin: '20px 0 6px',
              }}
            >
              E-posta
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                borderBottom: '1px solid var(--rule)',
                paddingBottom: '9px',
              }}
            >
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  fontFamily: "'EB Garamond',serif",
                  fontSize: '16px',
                  color: 'var(--ink)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {d.email}
              </div>
              <button
                type="button"
                onClick={() => actions.copy(d.email, 'E-posta kopyalandı')}
                style={{
                  border: '1px solid var(--rule)',
                  background: 'transparent',
                  color: 'var(--inkSoft)',
                  fontFamily: "'EB Garamond',serif",
                  fontSize: '14px',
                  padding: '7px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Kopyala
              </button>
            </div>
          </>
        )}

        {d.hasNote && (
          <>
            <div
              style={{
                fontFamily: "'EB Garamond',serif",
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--inkSoft)',
                margin: '20px 0 6px',
              }}
            >
              Not
            </div>
            <div
              style={{
                fontFamily: "'Caveat',cursive",
                fontSize: '21px',
                lineHeight: 1.3,
                color: 'var(--ink)',
              }}
            >
              {d.note}
            </div>
          </>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
          <button
            type="button"
            onClick={actions.editSelected}
            style={{
              flex: 1,
              border: '1px solid var(--ink)',
              background: 'transparent',
              color: 'var(--ink)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '16px',
              padding: '11px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={actions.askDelete}
            style={{
              flex: 1,
              border: 'none',
              background: 'var(--danger)',
              color: '#fff',
              fontFamily: "'EB Garamond',serif",
              fontSize: '16px',
              padding: '11px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  )
}

// Sol sayfa (yalnız geniş) — design satır 39-78. Logo + arama + grup ribbon'ları + büyük harf + eylemler + tema.

import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

export function LeftPage() {
  const { vals, state, actions } = useStore()

  return (
    <div style={vals.leftPage}>
      <button
        type="button"
        onClick={actions.toggleTheme}
        aria-label="Gündüz/Gece"
        style={{
          position: 'absolute',
          top: '24px',
          right: '24px',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          border: '1px solid var(--rule)',
          background: 'transparent',
          color: 'var(--inkSoft)',
          fontSize: '16px',
          cursor: 'pointer',
          lineHeight: 1,
        }}
      >
        {vals.lampIcon}
      </button>

      <div
        style={{
          fontFamily: "'Playfair Display',serif",
          fontWeight: 800,
          fontSize: '42px',
          lineHeight: 0.9,
          color: 'var(--gold)',
          textShadow: '0 1px 0 rgba(255,255,255,.25),0 2px 3px rgba(0,0,0,.18)',
          letterSpacing: '.5px',
        }}
      >
        fihrist
      </div>
      <div
        style={{
          fontFamily: "'EB Garamond',serif",
          fontStyle: 'italic',
          fontSize: '15px',
          color: 'var(--inkSoft)',
          marginTop: '4px',
          letterSpacing: '.3px',
        }}
      >
        — telefon rehberi —
      </div>

      {/* arama */}
      <div style={{ marginTop: '24px' }}>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: '11px',
            letterSpacing: '2px',
            color: 'var(--inkSoft)',
            textTransform: 'uppercase',
            marginBottom: '3px',
          }}
        >
          Ara
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            borderBottom: '1.5px solid var(--ink)',
            paddingBottom: '6px',
          }}
        >
          <span
            style={{
              width: '14px',
              height: '14px',
              border: '2px solid var(--inkSoft)',
              borderRadius: '50%',
              flexShrink: 0,
              position: 'relative',
            }}
          >
            <span
              style={{
                position: 'absolute',
                width: '7px',
                height: '2px',
                background: 'var(--inkSoft)',
                right: '-6px',
                bottom: '-1px',
                transform: 'rotate(45deg)',
              }}
            />
          </span>
          <input
            value={state.query}
            onChange={(e) => actions.onSearch(e.target.value)}
            placeholder="ad veya telefon…"
            style={{
              flex: 1,
              minWidth: 0,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontFamily: "'Caveat',cursive",
              fontSize: '22px',
              color: 'var(--ink)',
            }}
          />
          {vals.hasQuery && (
            <button
              type="button"
              aria-label="Aramayı temizle"
              onClick={actions.clearSearch}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--inkSoft)',
                fontSize: '18px',
                cursor: 'pointer',
                lineHeight: 1,
              }}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* grup ribbon'ları */}
      <div style={{ marginTop: '20px' }}>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: '11px',
            letterSpacing: '2px',
            color: 'var(--inkSoft)',
            textTransform: 'uppercase',
            marginBottom: '9px',
          }}
        >
          Gruplar
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {vals.groupRibbons.map((g) => (
            <button
              type="button"
              key={g.name}
              onClick={() => actions.setGroup(g.name)}
              style={parseStyle(g.style)}
            >
              <span style={parseStyle(g.dotStyle)} />
              <span style={{ flex: 1, textAlign: 'left' }}>{g.name}</span>
              <span style={{ fontFamily: "'EB Garamond',serif", fontSize: '13px', opacity: 0.7 }}>
                {g.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* büyük harf kimliği */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '13px' }}>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 900,
            fontSize: '54px',
            lineHeight: 0.78,
            color: 'var(--gold)',
            textShadow: '0 1px 0 rgba(255,255,255,.25),0 3px 5px rgba(0,0,0,.2)',
            whiteSpace: 'nowrap',
          }}
        >
          {vals.bigLabel}
        </div>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontStyle: 'italic',
            fontSize: '15px',
            color: 'var(--inkSoft)',
            paddingBottom: '8px',
            whiteSpace: 'nowrap',
          }}
        >
          {vals.bigCount}
        </div>
      </div>

      {/* eylemler */}
      <div
        style={{
          marginTop: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '18px',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={actions.openAdd}
          style={{
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: "'EB Garamond',serif",
            fontSize: '17px',
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            padding: 0,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: '18px' }}>✒</span> Yeni kayıt
        </button>
        <button
          type="button"
          onClick={actions.toggleMode}
          style={{
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: "'EB Garamond',serif",
            fontStyle: 'italic',
            fontSize: '16px',
            color: 'var(--gold)',
            padding: 0,
            borderBottom: '1px solid var(--gold)',
          }}
        >
          {vals.modeLink}
        </button>
      </div>
    </div>
  )
}

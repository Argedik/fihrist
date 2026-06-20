// Kompakt header (yalnız dar) — design satır 85-106. Logo+Yeni+tema, arama, yatay grup çipleri.

import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

export function CompactHeader() {
  const { vals, state, actions } = useStore()

  return (
    <div
      style={{
        flexShrink: 0,
        padding: '16px 40px 10px 22px',
        borderBottom: '1px solid var(--rule)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 800,
            fontSize: '24px',
            color: 'var(--gold)',
          }}
        >
          fihrist
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={actions.openAdd}
            style={{
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--ink)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '14px',
              padding: '5px 11px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            ✒ Yeni
          </button>
          <button
            type="button"
            onClick={actions.toggleTheme}
            aria-label="Gündüz/Gece"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--inkSoft)',
              fontSize: '15px',
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            {vals.lampIcon}
          </button>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          borderBottom: '1.5px solid var(--ink)',
          paddingBottom: '5px',
          marginTop: '12px',
        }}
      >
        <span
          style={{
            width: '13px',
            height: '13px',
            border: '2px solid var(--inkSoft)',
            borderRadius: '50%',
            flexShrink: 0,
            position: 'relative',
          }}
        >
          <span
            style={{
              position: 'absolute',
              width: '6px',
              height: '2px',
              background: 'var(--inkSoft)',
              right: '-5px',
              bottom: '-1px',
              transform: 'rotate(45deg)',
            }}
          />
        </span>
        <input
          value={state.query}
          onChange={(e) => actions.onSearch(e.target.value)}
          placeholder="Ara: ad veya telefon"
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontFamily: "'Caveat',cursive",
            fontSize: '20px',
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
              fontSize: '17px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        )}
      </div>

      <div
        className="fih-scroll"
        style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginTop: '11px' }}
      >
        {vals.groupRibbons.map((g) => (
          <button
            type="button"
            key={g.name}
            onClick={() => actions.setGroup(g.name)}
            style={parseStyle(g.chipStyle)}
          >
            <span style={parseStyle(g.dotStyle)} />
            {g.name}
          </button>
        ))}
        <button
          type="button"
          onClick={actions.toggleMode}
          style={{
            flexShrink: 0,
            border: '1px dashed var(--rule)',
            background: 'transparent',
            color: 'var(--gold)',
            fontFamily: "'EB Garamond',serif",
            fontStyle: 'italic',
            fontSize: '14px',
            padding: '6px 12px',
            borderRadius: '20px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {vals.modeLink}
        </button>
      </div>
    </div>
  )
}

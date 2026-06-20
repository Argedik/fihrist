// Gruplar modu — design satır 159-175. Grup kartları (renk şeridi + CRUD) + "Yeni grup".

import { useStore } from '../store/context'

export function GroupsMode() {
  const { vals, actions } = useStore()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '6px' }}>
      {vals.groupCards.map((g) => (
        <div
          key={g.name}
          data-testid={`group-card-${g.name}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '14px 16px',
            background: 'var(--cardBg)',
            borderRadius: '4px',
            boxShadow: '0 1px 4px rgba(0,0,0,.12)',
            position: 'relative',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 0,
              top: '8px',
              bottom: '8px',
              width: '5px',
              borderRadius: '0 3px 3px 0',
              background: g.color,
            }}
          />
          <div style={{ flex: 1, minWidth: 0, paddingLeft: '8px' }}>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontWeight: 700,
                fontSize: '19px',
                color: 'var(--ink)',
              }}
            >
              {g.name}
            </div>
            <div
              style={{
                fontFamily: "'EB Garamond',serif",
                fontStyle: 'italic',
                fontSize: '14px',
                color: 'var(--inkSoft)',
              }}
            >
              {g.count} kayıt
            </div>
          </div>
          <button
            type="button"
            onClick={() => actions.openRename(g.name)}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--gold)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '14px',
              cursor: 'pointer',
              borderBottom: '1px solid var(--gold)',
              padding: '2px 0',
              whiteSpace: 'nowrap',
            }}
          >
            Adı değiştir
          </button>
          <button
            type="button"
            onClick={() => actions.askDeleteGroup(g.name)}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--danger)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '14px',
              cursor: 'pointer',
              borderBottom: '1px solid var(--danger)',
              padding: '2px 0',
              whiteSpace: 'nowrap',
            }}
          >
            Sil
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={actions.openNewGroup}
        style={{
          border: '1.5px dashed var(--rule)',
          background: 'transparent',
          color: 'var(--ink)',
          fontFamily: "'EB Garamond',serif",
          fontSize: '16px',
          padding: '14px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        + Yeni grup
      </button>
    </div>
  )
}

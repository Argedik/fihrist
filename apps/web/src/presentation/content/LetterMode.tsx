// Harf modu — design satır 119-136. Margin çizgisi + boş durum + dotted-leader satırlar.

import { useStore } from '../store/context'
import { EntryRow } from './EntryRow'

export function LetterMode() {
  const { vals } = useStore()
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '62px',
          width: '1.5px',
          background: 'var(--margin)',
          opacity: 0.55,
        }}
      />
      {vals.letterEmpty && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '80%',
            gap: '8px',
            color: 'var(--inkSoft)',
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '46px',
              color: 'var(--rule)',
            }}
          >
            {vals.bigLabel}
          </div>
          <div style={{ fontFamily: "'EB Garamond',serif", fontStyle: 'italic', fontSize: '17px' }}>
            bu sayfa boş
          </div>
        </div>
      )}
      {vals.letterEntries.map((e) => (
        <EntryRow key={e.id} entry={e} leftPad="40px" />
      ))}
    </>
  )
}

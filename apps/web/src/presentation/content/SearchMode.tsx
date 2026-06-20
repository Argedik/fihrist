// Arama modu — design satır 138-157. Boş durum + harf-bölümlü sonuçlar.

import { Fragment } from 'react'
import { useStore } from '../store/context'
import { EntryRow } from './EntryRow'

export function SearchMode() {
  const { vals, state } = useStore()
  return (
    <>
      {vals.searchEmpty && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '70%',
            gap: '8px',
            color: 'var(--inkSoft)',
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: '40px',
              color: 'var(--rule)',
            }}
          >
            ⌕
          </div>
          <div style={{ fontFamily: "'EB Garamond',serif", fontStyle: 'italic', fontSize: '17px' }}>
            "{state.query}" için kayıt yok
          </div>
        </div>
      )}
      {vals.searchSections.map((sec) => (
        <Fragment key={sec.letter}>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 700,
              fontSize: '20px',
              color: 'var(--gold)',
              margin: '14px 0 2px',
              paddingLeft: '6px',
            }}
          >
            {sec.letter}
          </div>
          {sec.items.map((e) => (
            <EntryRow key={e.id} entry={e} leftPad="32px" />
          ))}
        </Fragment>
      ))}
    </>
  )
}

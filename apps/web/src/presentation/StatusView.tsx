// Yükleniyor / hata ekranı (FAZ 5). Tasarımın tipografisi + wood zemini (birebir ruhu; design'da yoktu, additive).

import type { CSSProperties } from 'react'
import { COVER } from '../config'
import { buildTheme } from './theme'

export function StatusView({ kind, onRetry }: { kind: 'loading' | 'error'; onRetry?: () => void }) {
  const wrap = {
    position: 'relative',
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    background: 'var(--wood)',
    backgroundColor: '#1c130b',
    ...buildTheme(COVER, false),
  } as CSSProperties

  return (
    <div style={wrap}>
      <div
        style={{
          fontFamily: "'Playfair Display',serif",
          fontWeight: 800,
          fontSize: '42px',
          color: 'var(--gold)',
          textShadow: '0 1px 0 rgba(255,255,255,.2)',
        }}
      >
        fihrist
      </div>
      <div
        style={{
          fontFamily: "'EB Garamond',serif",
          fontStyle: 'italic',
          fontSize: '17px',
          color: 'var(--paper)',
        }}
      >
        {kind === 'loading' ? 'Yükleniyor…' : 'Bağlanılamadı'}
      </div>
      {kind === 'error' && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          style={{
            marginTop: '6px',
            border: '1px solid var(--gold)',
            background: 'transparent',
            color: 'var(--gold)',
            fontFamily: "'EB Garamond',serif",
            fontSize: '16px',
            padding: '8px 18px',
            borderRadius: '7px',
            cursor: 'pointer',
          }}
        >
          Yeniden dene
        </button>
      )}
    </div>
  )
}

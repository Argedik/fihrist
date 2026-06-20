// Thumb index (A-Z) — design satır 181-188. 29 dikey sekme; ilk 6 gild; aktif/dolu/boş stilleri vals'te.

import { onActivate } from '../a11y'
import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

export function ThumbIndex() {
  const { vals, actions } = useStore()
  return (
    <div
      style={{
        position: 'absolute',
        top: '14px',
        bottom: '14px',
        right: '6px',
        width: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
        zIndex: 8,
      }}
    >
      {vals.thumbTabs.map((t) => (
        <div
          key={t.letter}
          data-testid={`thumb-${t.letter}`}
          role="button"
          tabIndex={0}
          aria-label={`${t.letter} harfine git`}
          onClick={() => actions.goLetter(t.letter)}
          onKeyDown={onActivate(() => actions.goLetter(t.letter))}
          style={parseStyle(t.style)}
        >
          {t.letter}
        </div>
      ))}
    </div>
  )
}

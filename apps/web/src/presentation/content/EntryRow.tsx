// Dotted-leader kişi satırı — design satır 129-134 (letter) / 149-154 (search). Tek fark: sol padding.

import { onActivate } from '../a11y'
import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'
import type { EntryVM } from '../store/vals'

export function EntryRow({ entry, leftPad }: { entry: EntryVM; leftPad: string }) {
  const { actions } = useStore()
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${entry.name} — detay`}
      onClick={() => actions.openDetail(entry.id)}
      onKeyDown={onActivate(() => actions.openDetail(entry.id))}
      style={{
        position: 'relative',
        height: '46px',
        display: 'flex',
        alignItems: 'flex-end',
        padding: `0 4px 9px ${leftPad}`,
        borderBottom: '1px solid var(--rule)',
        cursor: 'pointer',
      }}
    >
      <span style={parseStyle(entry.dotStyle)} />
      <span
        style={{
          fontFamily: "'Caveat',cursive",
          fontWeight: 600,
          fontSize: '27px',
          lineHeight: 0.9,
          color: 'var(--ink)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: '64%',
        }}
      >
        {entry.name}
      </span>
      <span
        style={{
          flex: 1,
          borderBottom: '1px dotted var(--rule)',
          margin: '0 10px 6px',
          minWidth: '14px',
        }}
      />
      <span
        style={{
          fontFamily: "'EB Garamond',serif",
          fontSize: '16px',
          color: 'var(--ink)',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            fontSize: '10.5px',
            fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
          }}
        >
          {entry.label}
        </span>
        {'  '}
        {entry.phone}
      </span>
    </div>
  )
}

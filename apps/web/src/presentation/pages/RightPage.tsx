// Sağ sayfa — design satır 82-189. Kompakt header (dar) + sayfa başlığı + dönen içerik + thumb index.

import { GroupsMode } from '../content/GroupsMode'
import { LetterMode } from '../content/LetterMode'
import { SearchMode } from '../content/SearchMode'
import { ThumbIndex } from '../content/ThumbIndex'
import { useStore } from '../store/context'
import { CompactHeader } from './CompactHeader'

export function RightPage() {
  const { vals, pageRef } = useStore()
  return (
    <div style={vals.rightPage}>
      {vals.isNarrow && <CompactHeader />}

      {/* sayfa başlığı (büyük harf / arama / gruplar) */}
      <div
        style={{
          flexShrink: 0,
          padding: '18px 56px 6px 28px',
          display: 'flex',
          alignItems: 'baseline',
          gap: '14px',
          borderBottom: '2px solid var(--ink)',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 900,
            fontSize: '40px',
            lineHeight: 1,
            color: 'var(--gold)',
            textShadow: '0 1px 0 rgba(255,255,255,.2)',
          }}
        >
          {vals.pageHeader}
        </div>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontStyle: 'italic',
            fontSize: '15px',
            color: 'var(--inkSoft)',
            whiteSpace: 'nowrap',
          }}
        >
          {vals.pageSub}
        </div>
      </div>

      {/* dönen içerik */}
      <div style={{ flex: 1, position: 'relative', perspective: '1700px', overflow: 'hidden' }}>
        <div style={vals.turnWrap}>
          <div
            ref={pageRef}
            className="fih-scroll"
            style={{
              height: '100%',
              overflowY: 'auto',
              position: 'relative',
              padding: '8px 56px 40px 28px',
            }}
          >
            {vals.isLetterMode && <LetterMode />}
            {vals.isSearchMode && <SearchMode />}
            {vals.isGroupsMode && <GroupsMode />}
          </div>
        </div>
      </div>

      {vals.showThumb && <ThumbIndex />}
    </div>
  )
}

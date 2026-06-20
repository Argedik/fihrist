// Kök sayfa — design satır 27-35 + 191-330. desk/book/fore-edge/ribbon/pagesWrap + 5 overlay.

import { ConfirmDialog } from './overlays/ConfirmDialog'
import { ContactForm } from './overlays/ContactForm'
import { DetailCard } from './overlays/DetailCard'
import { GroupDialog } from './overlays/GroupDialog'
import { Toast } from './overlays/Toast'
import { LeftPage } from './pages/LeftPage'
import { RightPage } from './pages/RightPage'
import { StatusView } from './StatusView'
import { StoreContext } from './store/context'
import { useFihrist } from './store/useFihrist'

export function FihristPage() {
  const store = useFihrist()
  const { vals, state, deskRef } = store

  if (state.phase === 'loading') return <StatusView kind="loading" />
  if (state.phase === 'error') return <StatusView kind="error" onRetry={store.actions.retry} />

  return (
    <StoreContext.Provider value={store}>
      <div ref={deskRef} data-testid="fih-desk" style={vals.desk}>
        <div style={vals.book}>
          {/* gilded fore-edge */}
          <div
            style={{
              position: 'absolute',
              top: '14px',
              bottom: '14px',
              right: '-4px',
              width: '7px',
              borderRadius: '0 4px 4px 0',
              background: 'linear-gradient(90deg,var(--gold2),var(--gold1) 40%,var(--gold2))',
              opacity: 0.85,
              zIndex: 1,
            }}
          />
          {/* bookmark ribbon */}
          <div
            style={{
              position: 'absolute',
              top: '-2px',
              right: '62px',
              width: '13px',
              height: '118px',
              background: 'linear-gradient(180deg,var(--ribbon),var(--ribbonD))',
              clipPath: 'polygon(0 0,100% 0,100% 100%,50% 86%,0 100%)',
              zIndex: 6,
              boxShadow: '0 6px 10px rgba(0,0,0,.28)',
              pointerEvents: 'none',
            }}
          />

          <div style={vals.pagesWrap}>
            {vals.isWide && <LeftPage />}
            <RightPage />
          </div>
        </div>

        {vals.detail && <DetailCard />}
        {vals.form && <ContactForm />}
        {state.confirm && <ConfirmDialog />}
        {state.groupDialog && <GroupDialog />}
        {state.toast && <Toast />}
      </div>
    </StoreContext.Provider>
  )
}

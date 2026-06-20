// Form kartı (ekle/düzenle) — design satır 245-294. Ad* doğrulama + dinamik telefon + gruplar.

import type { CSSProperties } from 'react'
import { parseStyle } from '../parse-style'
import { useStore } from '../store/context'

const labelStyle: CSSProperties = {
  fontFamily: "'EB Garamond',serif",
  fontSize: '11px',
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  color: 'var(--inkSoft)',
}

export function ContactForm() {
  const { vals, actions } = useStore()
  const f = vals.form
  if (!f) return null

  return (
    <div
      onClick={actions.cancelForm}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 45,
        background: 'rgba(20,14,7,.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        animation: 'fih-fade .15s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fih-scroll"
        style={{
          width: '100%',
          maxWidth: '400px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--cardBg)',
          borderRadius: '5px',
          boxShadow: '0 26px 60px -14px rgba(0,0,0,.6)',
          padding: '24px 24px 22px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 800,
              fontSize: '24px',
              color: 'var(--gold)',
            }}
          >
            {f.title}
          </div>
          <button
            type="button"
            aria-label="Kapat"
            onClick={actions.cancelForm}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--inkSoft)',
              fontSize: '22px',
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        <div style={{ ...labelStyle, marginBottom: '2px' }}>Ad *</div>
        <input
          // biome-ignore lint/a11y/noAutofocus: form açılışında ada odak (a11y/UX)
          autoFocus
          value={f.ad}
          onChange={(e) => actions.onAd(e.target.value)}
          placeholder="Ad"
          style={parseStyle(f.adInputStyle)}
        />
        {f.adError && (
          <div
            style={{
              fontFamily: "'EB Garamond',serif",
              fontStyle: 'italic',
              fontSize: '13px',
              color: 'var(--danger)',
              marginTop: '4px',
            }}
          >
            {f.adErrorText}
          </div>
        )}

        <div style={{ ...labelStyle, margin: '18px 0 2px' }}>Soyad</div>
        <input
          value={f.soyad}
          onChange={(e) => actions.onSoyad(e.target.value)}
          placeholder="Soyad"
          style={{
            width: '100%',
            border: 'none',
            borderBottom: '1.5px solid var(--rule)',
            background: 'transparent',
            outline: 'none',
            fontFamily: "'Caveat',cursive",
            fontSize: '24px',
            color: 'var(--ink)',
            padding: '3px 2px',
          }}
        />

        <div style={{ ...labelStyle, margin: '20px 0 8px' }}>Telefonlar</div>
        {f.phoneRows.map((row, i) => (
          <div
            key={i}
            style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}
          >
            <select
              value={row.label}
              onChange={(e) => actions.updatePhone(i, 'label', e.target.value)}
              style={{
                border: '1px solid var(--rule)',
                borderRadius: '6px',
                background: 'transparent',
                color: 'var(--ink)',
                fontFamily: "'EB Garamond',serif",
                fontSize: '14px',
                padding: '9px 6px',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="cep">cep</option>
              <option value="ev">ev</option>
              <option value="iş">iş</option>
            </select>
            <input
              value={row.number}
              onChange={(e) => actions.updatePhone(i, 'number', e.target.value)}
              placeholder="Numara"
              inputMode="tel"
              style={{
                flex: 1,
                minWidth: 0,
                border: 'none',
                borderBottom: '1.5px solid var(--rule)',
                background: 'transparent',
                outline: 'none',
                fontFamily: "'EB Garamond',serif",
                fontSize: '16px',
                color: 'var(--ink)',
                padding: '6px 2px',
              }}
            />
            {row.canRemove && (
              <button
                type="button"
                aria-label="Telefonu sil"
                onClick={() => actions.removePhone(i)}
                style={{
                  border: '1px solid var(--rule)',
                  background: 'transparent',
                  color: 'var(--danger)',
                  width: '34px',
                  height: '36px',
                  borderRadius: '6px',
                  fontSize: '17px',
                  cursor: 'pointer',
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={actions.addPhone}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--gold)',
            fontFamily: "'EB Garamond',serif",
            fontSize: '15px',
            cursor: 'pointer',
            padding: '2px 0',
            borderBottom: '1px solid var(--gold)',
            whiteSpace: 'nowrap',
          }}
        >
          + Telefon ekle
        </button>

        <div style={{ ...labelStyle, margin: '20px 0 2px' }}>E-posta</div>
        <input
          value={f.email}
          onChange={(e) => actions.onEmail(e.target.value)}
          placeholder="ornek@mail.com"
          inputMode="email"
          style={{
            width: '100%',
            border: 'none',
            borderBottom: '1.5px solid var(--rule)',
            background: 'transparent',
            outline: 'none',
            fontFamily: "'EB Garamond',serif",
            fontSize: '16px',
            color: 'var(--ink)',
            padding: '6px 2px',
          }}
        />

        <div style={{ ...labelStyle, margin: '20px 0 4px' }}>Not</div>
        <textarea
          value={f.note}
          onChange={(e) => actions.onNote(e.target.value)}
          placeholder="Not…"
          rows={2}
          style={{
            width: '100%',
            border: '1px solid var(--rule)',
            borderRadius: '6px',
            background: 'transparent',
            outline: 'none',
            fontFamily: "'Caveat',cursive",
            fontSize: '21px',
            color: 'var(--ink)',
            padding: '8px 10px',
            resize: 'vertical',
            lineHeight: 1.3,
          }}
        />

        <div style={{ ...labelStyle, margin: '20px 0 8px' }}>Gruplar</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {f.groupChips.map((gc) => (
            <button
              type="button"
              key={gc.name}
              onClick={() => actions.toggleDraftGroup(gc.name)}
              style={parseStyle(gc.style)}
            >
              <span style={parseStyle(gc.dotStyle)} />
              {gc.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '26px' }}>
          <button
            type="button"
            onClick={actions.cancelForm}
            style={{
              flex: 1,
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--ink)',
              fontFamily: "'EB Garamond',serif",
              fontSize: '16px',
              padding: '12px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            İptal
          </button>
          <button
            type="button"
            onClick={actions.saveForm}
            style={{
              flex: 1,
              border: 'none',
              background: 'var(--gold)',
              color: '#3a2a0c',
              fontFamily: "'EB Garamond',serif",
              fontWeight: 600,
              fontSize: '16px',
              padding: '12px',
              borderRadius: '7px',
              cursor: 'pointer',
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  )
}

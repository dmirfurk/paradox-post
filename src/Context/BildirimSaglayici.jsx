import { useCallback, useEffect, useState } from 'react'
import { BildirimBaglami } from './bildirimBaglami.js'

const TONLAR = {
  basari: 'border-cimen',
  tehlike: 'border-kirmizi',
  bilgi: 'border-pirinc',
}

const OTOMATIK_GIZLEME_MS = 4500

/** ekranin altinda birkac saniye gorunup kaybolan bildirim */
export function BildirimSaglayici({ children }) {
  const [bildirim, bildirimiAyarla] = useState(null)

  const bildir = useCallback((mesaj, ton = 'bilgi') => {
    bildirimiAyarla({ kimlik: Date.now(), mesaj, ton })
  }, [])

  useEffect(() => {
    if (!bildirim) return
    const zamanlayici = setTimeout(() => bildirimiAyarla(null), OTOMATIK_GIZLEME_MS)
    return () => clearTimeout(zamanlayici)
  }, [bildirim])

  return (
    <BildirimBaglami.Provider value={bildir}>
      {children}

      <div
        role="status"
        aria-live="polite"
        className="koyu-zemin pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:justify-end sm:px-6"
      >
        {bildirim && (
          <div
            key={bildirim.kimlik}
            className={`pointer-events-auto flex max-w-md items-center gap-4 border-l-4 bg-lacivert py-3 pr-3 pl-4 text-white shadow-[0_16px_32px_-16px_rgb(28_42_77/0.8)] ${TONLAR[bildirim.ton] ?? TONLAR.bilgi}`}
          >
            <span className="text-[15px]">{bildirim.mesaj}</span>
            <button
              type="button"
              onClick={() => bildirimiAyarla(null)}
              className="grid size-7 shrink-0 place-items-center text-white/70 hover:text-white"
              aria-label="Bildirimi kapat"
            >
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                <path d="M1 1l10 10M11 1 1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </BildirimBaglami.Provider>
  )
}

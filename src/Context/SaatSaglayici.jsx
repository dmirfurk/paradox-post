import { useCallback, useEffect, useMemo, useState } from 'react'
import { saatFarkiniOlc } from '../Services/saatServisi.js'
import { SaatBaglami } from './saatBaglami.js'

/** istek basarisiz olursa servis bu araliklarla yeniden denenir, sonra vazgecilir */
const YENIDEN_DENEME_MS = [3000, 10000, 30000, 60000]

/**
 * idare saatini saglar. acilista saat servisine sorulur ve sunucu ile cihaz saati arasindaki fark saklanir,
 * sonrasinda her an bu farkla hesaplanir. servise ulasilamazsa fark 0 kalir, yani cihaz saati kullanilir.
 */
export function SaatSaglayici({ children }) {
  const [fark, farkiAyarla] = useState(0)
  const [kaynak, kaynagiAyarla] = useState('yukleniyor')

  useEffect(() => {
    const iptal = new AbortController()
    let zamanlayici

    const dene = (denemeSirasi) => {
      saatFarkiniOlc(iptal.signal)
        .then((olculenFark) => {
          farkiAyarla(olculenFark)
          kaynagiAyarla('sunucu')
        })
        .catch((hata) => {
          if (iptal.signal.aborted) return
          kaynagiAyarla('cihaz')

          const bekleme = YENIDEN_DENEME_MS[denemeSirasi]
          console.warn('[saat] Saat servisine ulaşılamadı, cihaz saati kullanılıyor.', hata)
          if (bekleme !== undefined) zamanlayici = setTimeout(() => dene(denemeSirasi + 1), bekleme)
        })
    }

    dene(0)

    return () => {
      iptal.abort()
      clearTimeout(zamanlayici)
    }
  }, [])

  const simdi = useCallback(() => new Date(Date.now() + fark), [fark])
  const deger = useMemo(() => ({ simdi, kaynak }), [simdi, kaynak])

  return <SaatBaglami.Provider value={deger}>{children}</SaatBaglami.Provider>
}

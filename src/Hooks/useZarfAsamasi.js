import { useCallback, useEffect, useRef, useState } from 'react'

/** hareket bir sebeple bitmezse (or. sekme arka plandaysa) zarf yine de acilir */
const ACILIS_YEDEK_MS = 1600

/** isletim sisteminde "hareketi azalt" acik mi? */
export function hareketAzaltilmisMi() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * zarfin uc hali: 'kapali', 'aciliyor', 'acik'.
 * oyuncu zarfi kendisi acinca odak acilan mektubun basligina (baslikOgesi) tasinir.
 * @param {'kapali' | 'aciliyor' | 'acik' | (() => 'kapali' | 'aciliyor' | 'acik')} ilkAsama
 */
export function useZarfAsamasi(ilkAsama) {
  const [asama, asamayiAyarla] = useState(ilkAsama)
  const baslikOgesi = useRef(null)
  const elleAcildi = useRef(false)

  useEffect(() => {
    if (asama === 'acik' && elleAcildi.current) baslikOgesi.current?.focus()
  }, [asama])

  useEffect(() => {
    if (asama !== 'aciliyor') return
    const zamanlayici = setTimeout(() => asamayiAyarla('acik'), ACILIS_YEDEK_MS)
    return () => clearTimeout(zamanlayici)
  }, [asama])

  const ac = useCallback(() => {
    elleAcildi.current = true
    asamayiAyarla(hareketAzaltilmisMi() ? 'acik' : 'aciliyor')
  }, [])

  const acilisiBitir = useCallback(() => asamayiAyarla('acik'), [])

  return { asama, ac, acilisiBitir, baslikOgesi }
}

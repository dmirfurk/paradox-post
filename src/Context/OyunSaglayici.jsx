import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ilerlemeyiBul,
  ilerlemeyiKaydet,
  ilerlemeyiYukle,
  karsilamaDurumunuKaydet,
  karsilamaDurumunuYukle,
  mektuplariBirlestir,
  ozelMektuplariKaydet,
  ozelMektuplariYukle,
  ozelMektupOlustur,
  taslagiUygula,
} from '../Services/mektupServisi.js'
import { dogruTeslimatMi, oduluHesapla, rutbeBilgisi } from '../Services/oyunServisi.js'
import { anahtariCikar } from '../Utils/nesne.js'
import { OyunBaglami } from './oyunBaglami.js'
import { useSaat } from './saatBaglami.js'

/**
 * oyunun tek veri kaynagi. ozel mektuplar ve ilerleme burada tutulur, her degisiklikte LocalStorage'a yazilir.
 * teslim, olusturma ve duzenleme tarihleri idare saatinden alinir.
 */
export function OyunSaglayici({ children }) {
  const { simdi } = useSaat()

  // fonksiyon verildigi icin LocalStorage yalnizca ilk acilista okunur
  const [ozelMektuplar, ozelMektuplariAyarla] = useState(ozelMektuplariYukle)
  const [ilerleme, ilerlemeyiAyarla] = useState(ilerlemeyiYukle)
  const [karsilandi, karsilandiAyarla] = useState(karsilamaDurumunuYukle)

  // bu oturumda zarfi acilmis mektuplar, sayfa yenilenince zarflar yeniden kapanir
  const [acilanMektuplar, acilanMektuplariAyarla] = useState(() => new Set())

  useEffect(() => ozelMektuplariKaydet(ozelMektuplar), [ozelMektuplar])
  useEffect(() => ilerlemeyiKaydet(ilerleme), [ilerleme])
  useEffect(() => karsilamaDurumunuKaydet(karsilandi), [karsilandi])

  const mektuplar = useMemo(() => mektuplariBirlestir(ozelMektuplar), [ozelMektuplar])
  const ilerlemeyiGetir = useCallback((mektupKimligi) => ilerlemeyiBul(ilerleme, mektupKimligi), [ilerleme])

  const karsilandiIsaretle = useCallback(() => karsilandiAyarla(true), [])

  const mektubuAcildiIsaretle = useCallback((kimlik) => {
    acilanMektuplariAyarla((onceki) => (onceki.has(kimlik) ? onceki : new Set(onceki).add(kimlik)))
  }, [])

  // ---- CRUD: yalnizca ozel mektuplar uzerinde calisir ----

  const mektupEkle = useCallback(
    (taslak) => {
      const mektup = ozelMektupOlustur(taslak, simdi())
      ozelMektuplariAyarla((onceki) => [mektup, ...onceki])
      return mektup
    },
    [simdi],
  )

  const mektupGuncelle = useCallback(
    (kimlik, taslak) => {
      const mevcut = ozelMektuplar.find((mektup) => mektup.kimlik === kimlik)
      if (!mevcut) return

      const guncel = taslagiUygula(mevcut, taslak, simdi())
      ozelMektuplariAyarla((onceki) => onceki.map((mektup) => (mektup.kimlik === kimlik ? guncel : mektup)))

      // hedef evren degistiyse bulmaca da degismistir, eski teslimat silinir
      if (mevcut.hedefEvren !== guncel.hedefEvren) ilerlemeyiAyarla((onceki) => anahtariCikar(onceki, kimlik))
    },
    [ozelMektuplar, simdi],
  )

  const mektupSil = useCallback((kimlik) => {
    ozelMektuplariAyarla((onceki) => onceki.filter((mektup) => mektup.kimlik !== kimlik))
    ilerlemeyiAyarla((onceki) => anahtariCikar(onceki, kimlik))
  }, [])

  // ---- oyun akisi ----

  /**
   * mektubu secilen evrene teslim etmeyi dener
   * @returns {{ dogru: boolean, kazanilanPuan: number, deneme: number } | null}
   */
  const mektupTeslimEt = useCallback(
    (mektupKimligi, evrenKimligi) => {
      const mektup = mektuplar.find((oge) => oge.kimlik === mektupKimligi)
      const simdiki = ilerlemeyiBul(ilerleme, mektupKimligi)
      if (!mektup || simdiki.durum === 'teslim') return null

      const dogru = dogruTeslimatMi(mektup, evrenKimligi)
      const deneme = simdiki.deneme + 1
      const kazanilanPuan = dogru ? oduluHesapla(mektup, simdiki.deneme) : 0
      const sonraki = dogru
        ? { durum: 'teslim', deneme, kazanilanPuan, teslimEvreni: evrenKimligi, cozulme: simdi().toISOString() }
        : { ...simdiki, deneme }

      ilerlemeyiAyarla((onceki) => ({ ...onceki, [mektupKimligi]: sonraki }))
      return { dogru, kazanilanPuan, deneme }
    },
    [mektuplar, ilerleme, simdi],
  )

  /** teslim bekleyen ilk sistem mektubu (istenirse biri haric) */
  const siradakiMektubuBul = useCallback(
    (haricKimlik) =>
      mektuplar.find(
        (mektup) => !mektup.ozelMi && mektup.kimlik !== haricKimlik && ilerlemeyiGetir(mektup.kimlik).durum === 'bekliyor',
      ),
    [mektuplar, ilerlemeyiGetir],
  )

  const istatistik = useMemo(() => {
    const sistemMektuplari = mektuplar.filter((mektup) => !mektup.ozelMi)
    const teslimSayisi = sistemMektuplari.filter((mektup) => ilerlemeyiGetir(mektup.kimlik).durum === 'teslim').length
    const toplamPuan = Object.values(ilerleme).reduce((toplam, kayit) => toplam + (kayit?.kazanilanPuan ?? 0), 0)

    return {
      toplamPuan,
      rutbe: rutbeBilgisi(toplamPuan),
      sistemSayisi: sistemMektuplari.length,
      teslimSayisi,
      bekleyenSayisi: sistemMektuplari.length - teslimSayisi,
      ozelSayisi: ozelMektuplar.length,
    }
  }, [mektuplar, ilerleme, ilerlemeyiGetir, ozelMektuplar.length])

  const deger = useMemo(
    () => ({
      mektuplar,
      ilerleme,
      ilerlemeyiGetir,
      istatistik,
      siradakiMektubuBul,
      mektupEkle,
      mektupGuncelle,
      mektupSil,
      mektupTeslimEt,
      acilanMektuplar,
      mektubuAcildiIsaretle,
      karsilandi,
      karsilandiIsaretle,
    }),
    [
      mektuplar,
      ilerleme,
      ilerlemeyiGetir,
      istatistik,
      siradakiMektubuBul,
      mektupEkle,
      mektupGuncelle,
      mektupSil,
      mektupTeslimEt,
      acilanMektuplar,
      mektubuAcildiIsaretle,
      karsilandi,
      karsilandiIsaretle,
    ],
  )

  return <OyunBaglami.Provider value={deger}>{children}</OyunBaglami.Provider>
}

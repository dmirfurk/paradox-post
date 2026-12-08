import { SISTEM_MEKTUPLARI } from '../Data/mektuplar.js'
import { ILK_DENEME_BONUSU, ZORLUKLAR } from '../Interfaces/mektup.js'

/**
 * oyun kurallari: teslimat kontrolu, XP odulu ve rutbe hesabi.
 * rutbe esikleri sabit XP degil, sistem mektuplarindan alinabilecek en yuksek XP'nin payidir.
 * mektup eklenip cikarilinca esikler kendiliginden olceklenir.
 */
const RUTBELER = [
  { seviye: 1, unvan: 'Yeni Postacı', pay: 0 },
  { seviye: 2, unvan: 'Posta Memuru', pay: 0.15 },
  { seviye: 3, unvan: 'Boyutlararası Kurye', pay: 0.35 },
  { seviye: 4, unvan: 'Zaman Navigatörü', pay: 0.55 },
  { seviye: 5, unvan: 'Kıdemli Postacı', pay: 0.75 },
  { seviye: 6, unvan: 'Zamanlararası Usta', pay: 0.95 },
]

function temelPuaniBul(mektup) {
  return ZORLUKLAR[mektup.zorluk]?.temelPuan ?? 0
}

/** butun sistem mektuplari ilk denemede teslim edilirse alinacak XP (25 mektupla 1125) */
export const EN_YUKSEK_PUAN = SISTEM_MEKTUPLARI.reduce(
  (toplam, mektup) => toplam + temelPuaniBul(mektup) + ILK_DENEME_BONUSU,
  0,
)

const RUTBE_ESIKLERI = RUTBELER.map((rutbe) => ({ ...rutbe, enAzPuan: Math.round(rutbe.pay * EN_YUKSEK_PUAN) }))

export function dogruTeslimatMi(mektup, evrenKimligi) {
  return mektup.hedefEvren === evrenKimligi
}

/**
 * dogru teslimatta verilecek XP. oyuncunun yazdigi mektuplar XP vermez.
 * @param {import('../Interfaces/mektup.js').Mektup} mektup
 * @param {number} oncekiDeneme teslimattan onceki deneme sayisi
 */
export function oduluHesapla(mektup, oncekiDeneme) {
  if (mektup.ozelMi) return 0
  const temel = temelPuaniBul(mektup)
  return oncekiDeneme === 0 ? temel + ILK_DENEME_BONUSU : temel
}

/** oyuncunun rutbesini ve bir sonraki rutbeye ilerleme oranini (0-1) dondurur */
export function rutbeBilgisi(puan) {
  const sira = RUTBE_ESIKLERI.findLastIndex((rutbe) => puan >= rutbe.enAzPuan)
  const simdiki = RUTBE_ESIKLERI[sira]
  const sonraki = RUTBE_ESIKLERI[sira + 1] ?? null
  const oran = sonraki ? (puan - simdiki.enAzPuan) / (sonraki.enAzPuan - simdiki.enAzPuan) : 1

  return { simdiki, sonraki, ilerleme: Math.min(Math.max(oran, 0), 1) }
}

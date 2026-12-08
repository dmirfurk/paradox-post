import { SISTEM_MEKTUPLARI } from '../Data/mektuplar.js'
import { bosIlerlemeOlustur } from '../Interfaces/mektup.js'
import { jsonOku, jsonYaz } from '../Utils/depolama.js'

/**
 * mektup verisinin okunmasi, yazilmasi ve ozel mektup kayitlarinin hazirlanmasi.
 * sistem mektuplari koddan (Data/mektuplar.js), ozel mektuplar ve ilerleme LocalStorage'dan gelir.
 */

/** @returns {import('../Interfaces/mektup.js').Mektup[]} */
export function ozelMektuplariYukle() {
  const deger = jsonOku('ozelMektuplar', [])
  return Array.isArray(deger) ? deger.filter(gecerliKayitMi) : []
}

export function ozelMektuplariKaydet(mektuplar) {
  jsonYaz('ozelMektuplar', mektuplar)
}

/** @returns {Record<string, import('../Interfaces/mektup.js').MektupIlerlemesi>} */
export function ilerlemeyiYukle() {
  const deger = jsonOku('ilerleme', {})
  return deger && typeof deger === 'object' && !Array.isArray(deger) ? deger : {}
}

export function ilerlemeyiKaydet(ilerleme) {
  jsonYaz('ilerleme', ilerleme)
}

/** oyuncu atama yazisini (karsilama ekrani) okuyup vardiyaya basladi mi? */
export function karsilamaDurumunuYukle() {
  return jsonOku('karsilandi', false) === true
}

export function karsilamaDurumunuKaydet(karsilandi) {
  jsonYaz('karsilandi', karsilandi)
}

export function mektuplariBirlestir(ozelMektuplar) {
  return [...SISTEM_MEKTUPLARI, ...ozelMektuplar]
}

/** kaydi olmayan mektup icin bos ilerleme dondurur */
export function ilerlemeyiBul(ilerleme, mektupKimligi) {
  return ilerleme[mektupKimligi] ?? bosIlerlemeOlustur()
}

/**
 * formdan gelen taslaktan yeni bir ozel mektup olusturur
 * @param {import('../Interfaces/mektup.js').MektupTaslagi} taslak
 * @param {Date} zaman idare saati
 * @returns {import('../Interfaces/mektup.js').Mektup}
 */
export function ozelMektupOlustur(taslak, zaman) {
  const tarih = zaman.toISOString()
  return { kimlik: kimlikUret(), ...taslagiTemizle(taslak), ozelMi: true, olusturulma: tarih, guncellenme: tarih }
}

/**
 * var olan ozel mektuba duzenlenmis taslagi uygular
 * @param {import('../Interfaces/mektup.js').Mektup} mektup
 * @param {import('../Interfaces/mektup.js').MektupTaslagi} taslak
 * @param {Date} zaman idare saati
 */
export function taslagiUygula(mektup, taslak, zaman) {
  return { ...mektup, ...taslagiTemizle(taslak), guncellenme: zaman.toISOString() }
}

function taslagiTemizle(taslak) {
  const temizle = (deger) => (deger ?? '').trim()
  return {
    baslik: temizle(taslak.baslik),
    gonderen: temizle(taslak.gonderen),
    alici: temizle(taslak.alici),
    metin: temizle(taslak.metin),
    hedefEvren: taslak.hedefEvren,
    zorluk: taslak.zorluk,
    ipucu: temizle(taslak.ipucu),
  }
}

function kimlikUret() {
  // crypto.randomUUID yalnizca HTTPS ve localhost'ta calisir,
  // uygulama yerel ag IP'si uzerinden acilirsa yedek bir kimlik uretilir
  if (typeof crypto?.randomUUID === 'function') return crypto.randomUUID()
  return `M-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/** elle bozulmus kayitlari ayiklar */
function gecerliKayitMi(oge) {
  return (
    oge !== null &&
    typeof oge === 'object' &&
    typeof oge.kimlik === 'string' &&
    typeof oge.baslik === 'string' &&
    typeof oge.metin === 'string' &&
    oge.ozelMi === true
  )
}

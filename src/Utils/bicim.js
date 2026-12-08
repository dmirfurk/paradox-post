// tum tarih ve saatler cihazin ayarindan bagimsiz olarak turkiye saatiyle gosterilir
const SAAT_DILIMI = 'Europe/Istanbul'

const bicimleyici = (secenekler) => new Intl.DateTimeFormat('tr-TR', { ...secenekler, timeZone: SAAT_DILIMI })

const tarihSaatBicimi = bicimleyici({ dateStyle: 'medium', timeStyle: 'short' })
const damgaBicimi = bicimleyici({ day: '2-digit', month: '2-digit', year: '2-digit' })
const uzunTarihBicimi = bicimleyici({ dateStyle: 'long' })
const saatBicimi = bicimleyici({ hour: '2-digit', minute: '2-digit' })

/** iso tarihi "8 Ara 2026 14:05" bicimine cevirir, gecersiz tarihte bos doner */
export function tarihSaatBicimle(iso) {
  const tarih = new Date(iso)
  return Number.isNaN(tarih.getTime()) ? '' : tarihSaatBicimi.format(tarih)
}

/** posta damgasi icin kisa tarih: 08.12.26 */
export function damgaTarihiBicimle(iso) {
  const tarih = iso ? new Date(iso) : new Date()
  return Number.isNaN(tarih.getTime()) ? '' : damgaBicimi.format(tarih)
}

/** mektup basligi icin uzun tarih: 8 Aralik 2026 */
export function uzunTarihBicimle(tarih) {
  return uzunTarihBicimi.format(tarih)
}

/** ust seritteki saat: 14:05 */
export function saatBicimle(tarih) {
  return saatBicimi.format(tarih)
}

/** turkce buyuk/kucuk harf kurallarina gore (I/ı, İ/i) aramaya uygun metin */
export function aramaIcinSadelestir(metin) {
  return (metin ?? '').toLocaleLowerCase('tr').trim()
}

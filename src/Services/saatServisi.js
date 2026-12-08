/**
 * idare saati: TimeAPI.io'dan UTC saatini alir.
 * ucretsizdir, anahtar istemez ve tarayicidan dogrudan cagrilabilir.
 * belge: https://timeapi.io/swagger/index.html
 */
const SAAT_API_ADRESI = 'https://timeapi.io/api/time/current/zone?timeZone=UTC'

/** servis bu surede cevap vermezse istek iptal edilir (cevap cogu zaman 0,2-4 sn surer) */
const ZAMAN_ASIMI_MS = 8000

/**
 * sunucu saati ile cihaz saati arasindaki farki milisaniye olarak olcer.
 * istek gidip gelirken zaman gectigi icin sunucunun saati, istegin gonderildigi ve cevabin geldigi anlarin ortasina denk sayilir.
 * cevaptaki dateTime alani saat dilimi icermedigi icin Date ile ayristirilmaz, yil/ay/gun alanlarindan Date.UTC ile hesaplanir.
 * @param {AbortSignal} sinyal bilesen kalkinca istegi iptal etmek icin
 * @returns {Promise<number>} sunucu saati - cihaz saati (ms)
 */
export async function saatFarkiniOlc(sinyal) {
  const gonderim = Date.now()
  const cevap = await fetch(SAAT_API_ADRESI, {
    signal: AbortSignal.any([sinyal, AbortSignal.timeout(ZAMAN_ASIMI_MS)]),
    cache: 'no-store',
  })
  const varis = Date.now()
  if (!cevap.ok) throw new Error(`Saat servisi ${cevap.status} kodu döndürdü`)

  const { year, month, day, hour, minute, seconds, milliSeconds } = await cevap.json()
  const sunucuZamani = Date.UTC(year, month - 1, day, hour, minute, seconds, milliSeconds)
  if (!Number.isFinite(sunucuZamani)) throw new Error('Saat servisinin cevabı okunamadı')

  return sunucuZamani - (gonderim + varis) / 2
}

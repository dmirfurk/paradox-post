// LocalStorage islemleri. tarayici kayda izin vermezse (gizli sekme, dolu depo) uygulama yine calisir.
const ONEK = 'paradox-post:'

/**
 * @template T
 * @param {string} anahtar
 * @param {T} varsayilan
 * @returns {T}
 */
export function jsonOku(anahtar, varsayilan) {
  try {
    const ham = window.localStorage.getItem(ONEK + anahtar)
    return ham === null ? varsayilan : JSON.parse(ham)
  } catch (hata) {
    console.warn(`[depolama] "${anahtar}" okunamadı:`, hata)
    return varsayilan
  }
}

/**
 * @param {string} anahtar
 * @param {unknown} deger
 */
export function jsonYaz(anahtar, deger) {
  try {
    window.localStorage.setItem(ONEK + anahtar, JSON.stringify(deger))
  } catch (hata) {
    console.warn(`[depolama] "${anahtar}" yazılamadı:`, hata)
  }
}

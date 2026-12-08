/**
 * mektup veri modeli. proje JavaScript ile yazildigi icin TypeScript arayuzu yerine JSDoc tipleri kullanilir,
 * VS Code bunlari otomatik tamamlama ve tip ipucu olarak gosterir.
 */

/** @typedef {'kolay' | 'orta' | 'zor'} Zorluk */
/** @typedef {'bekliyor' | 'teslim'} MektupDurumu */

/**
 * @typedef {Object} Mektup
 * @property {string} kimlik         sistem: "SIS-01", ozel: UUID
 * @property {string} baslik
 * @property {string} gonderen
 * @property {string} alici
 * @property {string} metin
 * @property {string} hedefEvren     dogru evrenin kimligi
 * @property {Zorluk} zorluk
 * @property {string} ipucu          yanlis teslimatta gosterilen ipucu
 * @property {boolean} ozelMi        oyuncunun yazdigi mektup mu?
 * @property {string} [olusturulma]  ISO tarih, yalnizca ozel mektuplarda
 * @property {string} [guncellenme]  ISO tarih, yalnizca ozel mektuplarda
 */

/**
 * oyuncunun bir mektuptaki ilerlemesi, LocalStorage'da mektup kimligine gore tutulur
 * @typedef {Object} MektupIlerlemesi
 * @property {MektupDurumu} durum
 * @property {number} deneme              toplam teslimat denemesi
 * @property {number} kazanilanPuan       bu mektuptan kazanilan XP
 * @property {string | null} teslimEvreni dogru teslim edilen evren
 * @property {string | null} cozulme      teslim tarihi (ISO), posta damgasinda gorunur
 */

/**
 * olusturma ve duzenleme formunun verisi
 * @typedef {Pick<Mektup, 'baslik' | 'gonderen' | 'alici' | 'metin' | 'hedefEvren' | 'zorluk' | 'ipucu'>} MektupTaslagi
 */

/** @type {Record<Zorluk, { etiket: string, temelPuan: number }>} */
export const ZORLUKLAR = {
  kolay: { etiket: 'Kolay', temelPuan: 20 },
  orta: { etiket: 'Orta', temelPuan: 35 },
  zor: { etiket: 'Zor', temelPuan: 50 },
}

/** ilk denemede dogru teslimat bonusu (XP) */
export const ILK_DENEME_BONUSU = 10

/** form alanlarinin karakter sinirlari */
export const MEKTUP_SINIRLARI = {
  baslik: 60,
  gonderen: 40,
  alici: 40,
  metin: 600,
  ipucu: 160,
}

const ZORUNLU_ALANLAR = {
  baslik: 'Başlık',
  gonderen: 'Gönderen',
  alici: 'Alıcı',
  metin: 'Mektup metni',
}

/** @returns {MektupTaslagi} */
export function bosTaslakOlustur() {
  return { baslik: '', gonderen: '', alici: '', metin: '', hedefEvren: '', zorluk: 'orta', ipucu: '' }
}

/**
 * var olan mektuptan duzenleme formunun taslagini cikarir
 * @param {Mektup} mektup
 * @returns {MektupTaslagi}
 */
export function taslagaCevir({ baslik, gonderen, alici, metin, hedefEvren, zorluk, ipucu }) {
  return { baslik, gonderen, alici, metin, hedefEvren, zorluk, ipucu: ipucu ?? '' }
}

/** @returns {MektupIlerlemesi} */
export function bosIlerlemeOlustur() {
  return { durum: 'bekliyor', deneme: 0, kazanilanPuan: 0, teslimEvreni: null, cozulme: null }
}

/**
 * taslagi dogrular ve hatali alanlarin mesajlarini dondurur. bos nesne = gecerli.
 * @param {MektupTaslagi} taslak
 * @param {string[]} evrenKimlikleri
 * @returns {Partial<Record<keyof MektupTaslagi, string>>}
 */
export function taslagiDogrula(taslak, evrenKimlikleri) {
  const hatalar = {}

  for (const [alan, etiket] of Object.entries(ZORUNLU_ALANLAR)) {
    if (!(taslak[alan] ?? '').trim()) hatalar[alan] = `${etiket} boş bırakılamaz.`
  }
  for (const [alan, sinir] of Object.entries(MEKTUP_SINIRLARI)) {
    if ((taslak[alan] ?? '').trim().length > sinir) hatalar[alan] = `En fazla ${sinir} karakter olabilir.`
  }
  if (!evrenKimlikleri.includes(taslak.hedefEvren)) hatalar.hedefEvren = 'Bir hedef evren seç.'
  if (!(taslak.zorluk in ZORLUKLAR)) hatalar.zorluk = 'Geçerli bir zorluk seç.'

  return hatalar
}

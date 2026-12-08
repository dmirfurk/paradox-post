import { ILK_DENEME_BONUSU, ZORLUKLAR } from '../Interfaces/mektup.js'

const SEVIYELER = Object.keys(ZORLUKLAR)
const CUBUK_YUKSEKLIKLERI = ['h-2', 'h-2.5', 'h-3']

/** uc cubuklu zorluk gostergesi ve odul bilgisi */
export function ZorlukEtiketi({ mektup, bonusuGoster = false, sinif = '' }) {
  const zorluk = ZORLUKLAR[mektup.zorluk] ?? ZORLUKLAR.orta
  const seviye = Math.max(SEVIYELER.indexOf(mektup.zorluk), 0) + 1

  let odul = `${zorluk.temelPuan} XP`
  if (mektup.ozelMi) odul = 'Kişisel görev, XP vermez'
  else if (bonusuGoster) odul += `, ilk denemede +${ILK_DENEME_BONUSU} XP`

  return (
    <p className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm ${sinif}`}>
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {SEVIYELER.map((anahtar, sira) => (
          <span
            key={anahtar}
            className={`w-[5px] ${CUBUK_YUKSEKLIKLERI[sira]} ${sira < seviye ? 'bg-lacivert' : 'bg-lacivert/20'}`}
          />
        ))}
      </span>
      <span className="font-semibold">
        <span className="sr-only">Zorluk: </span>
        {zorluk.etiket}
      </span>
      <span className="text-lacivert-soluk">{odul}</span>
    </p>
  )
}

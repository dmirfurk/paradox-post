import { Pul } from './Pul.jsx'

/** evren atlasindaki bir evren: albume yapistirilmis pul, tanim, ipuclari ve teslimat sayisi */
export function AtlasMaddesi({ evren, teslimSayisi }) {
  const ipuclari = evren.ipuclari.join(', ').toLocaleLowerCase('tr')

  return (
    <article className="grid gap-6 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-8 2xl:grid-cols-1">
      <div className="relative w-32 sm:w-full 2xl:w-36">
        <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-3 bg-white/70 ring-1 ring-lacivert/10" />
        <Pul evren={evren} />
      </div>

      <div>
        <h2 className={`baslik-2 ${evren.tema.metin}`}>{evren.ad}</h2>
        <p className="mt-1 font-semibold">{evren.kisaTanim}</p>
        <p className="mt-3 text-lacivert-soluk">{evren.aciklama}</p>
        <p className="mt-4">
          <span className="font-semibold">Mektuplarda arayacağın ipuçları:</span> {ipuclari}.
        </p>
        <p className="mt-3 text-sm text-lacivert-soluk">
          {teslimSayisi === 0
            ? 'Bu evrene henüz mektup teslim etmedin.'
            : `Bu evrene ${teslimSayisi} mektup teslim ettin.`}
        </p>
      </div>
    </article>
  )
}

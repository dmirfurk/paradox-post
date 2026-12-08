import { ZarfArkasi } from './ZarfArkasi.jsx'

/** mektup sayfasinda henuz acilmamis zarf: solda baslik ve dugme, sagda zarfin arkasi */
export function MuhurluZarf({ baslik, children, mektup, asama, ac, acildi }) {
  const aciliyor = asama === 'aciliyor'

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-[1fr_auto] md:gap-x-12 md:gap-y-8">
      <div className="md:self-end">
        <h1 className="baslik-1">{baslik}</h1>
        {children}
      </div>
      <div className="w-full max-w-[52rem] md:col-start-2 md:row-span-2 md:row-start-1 md:self-end md:justify-self-end">
        <ZarfArkasi mektup={mektup} aciliyor={aciliyor} ac={ac} acildi={acildi} />
      </div>
      <div className="md:col-start-1 md:row-start-2">
        <button type="button" className="dugme dugme-ana" onClick={ac} disabled={aciliyor}>
          {aciliyor ? 'Zarf açılıyor' : 'Zarfı aç'}
        </button>
      </div>
    </div>
  )
}

/** sayfa basligi, aciklama ve istege bagli sag taraf dugmeleri */
export function SayfaBasligi({ baslik, aciklama, eylemler }) {
  return (
    <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h1 className="baslik-1">{baslik}</h1>
        {aciklama && <p className="mt-3 text-lg text-lacivert-soluk">{aciklama}</p>}
      </div>
      {eylemler && <div className="flex shrink-0 gap-2">{eylemler}</div>}
    </header>
  )
}

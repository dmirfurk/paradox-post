import { useOyun } from '../Context/oyunBaglami.js'
import { AtlasMaddesi } from '../Components/AtlasMaddesi.jsx'
import { SayfaBasligi } from '../Components/SayfaBasligi.jsx'
import { EVRENLER } from '../Data/evrenler.js'

/** dort evrenin pul albumu, oyuncu mektuplardaki ipuclarini buradan karsilastirir */
export function EvrenAtlasi() {
  const { ilerleme } = useOyun()

  const teslimSayisiniBul = (evrenKimligi) =>
    Object.values(ilerleme).filter((kayit) => kayit?.durum === 'teslim' && kayit.teslimEvreni === evrenKimligi).length

  return (
    <>
      <SayfaBasligi
        baslik="Evren atlası"
        aciklama="Her evrenin kendine has izleri var. Bir mektubun nereye ait olduğunu bulmak için buradaki ipuçlarına başvur."
      />

      <ul className="grid gap-px bg-lacivert/15 shadow-sayfa md:grid-cols-2 2xl:grid-cols-4">
        {EVRENLER.map((evren) => (
          <li key={evren.kimlik} className="bg-kagit p-6 sm:p-10">
            <AtlasMaddesi evren={evren} teslimSayisi={teslimSayisiniBul(evren.kimlik)} />
          </li>
        ))}
      </ul>
    </>
  )
}

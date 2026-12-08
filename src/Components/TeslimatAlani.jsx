import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ILK_DENEME_BONUSU } from '../Interfaces/mektup.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { evrenGetir } from '../Data/evrenler.js'
import { EvrenSecici } from './EvrenSecici.jsx'
import { PulYeri } from './Zarf.jsx'

// oyuncu kendi mektubuna ipucu yazmadiysa gosterilir
const YEDEK_IPUCU = 'Mektubun çevre tasvirini tekrar oku ve Evren atlasındaki ipuçlarıyla karşılaştır.'

/**
 * mektubu bir evrene teslim etme alani: oyuncu bir evrenin pulunu secip gonderir.
 * yanlis denenen pullar kapanir ve "iade" kasesi alir, dogru cevap teslimata kadar hicbir yerde gosterilmez.
 */
export function TeslimatAlani({ mektup }) {
  const { ilerlemeyiGetir, siradakiMektubuBul, mektupTeslimEt } = useOyun()
  const ilerleme = ilerlemeyiGetir(mektup.kimlik)

  const [secilenKimlik, secilenKimligiAyarla] = useState('')
  const [yanlisKimlikler, yanlisKimlikleriAyarla] = useState([])
  const [sonSonuc, sonSonucuAyarla] = useState(null)

  if (ilerleme.durum === 'teslim') {
    return (
      <TeslimOzeti
        mektup={mektup}
        ilerleme={ilerleme}
        yeniTeslim={Boolean(sonSonuc?.dogru)}
        siradakiMektup={siradakiMektubuBul(mektup.kimlik)}
      />
    )
  }

  const gonderildiginde = (olay) => {
    olay.preventDefault()
    if (!secilenKimlik) return

    const sonuc = mektupTeslimEt(mektup.kimlik, secilenKimlik)
    if (!sonuc) return

    sonSonucuAyarla({ ...sonuc, evrenKimligi: secilenKimlik })
    if (!sonuc.dogru) {
      yanlisKimlikleriAyarla((onceki) => [...onceki, secilenKimlik])
      secilenKimligiAyarla('')
    }
  }

  const yanlisEvren = sonSonuc && !sonSonuc.dogru ? evrenGetir(sonSonuc.evrenKimligi) : null

  return (
    <section aria-labelledby="teslimat-basligi" className="mt-12 border-t-2 border-lacivert pt-8 xl:mt-0">
      <h2 id="teslimat-basligi" className="baslik-2">
        Hangi pulu yapıştıracaksın?
      </h2>
      <p className="mt-2 max-w-2xl text-lacivert-soluk">
        Mektuptaki ipuçlarını evrenlerle karşılaştır. Emin değilsen{' '}
        <Link to="/evren-atlasi" className="metin-baglanti">
          Evren atlasına
        </Link>{' '}
        bak.
      </p>

      {yanlisEvren && (
        <div role="alert" className="mt-6 flex flex-col gap-4 bg-kagit p-5 shadow-zarf sm:flex-row sm:items-center sm:gap-6">
          <span key={sonSonuc.deneme} className="kase self-start motion-safe:animate-kase-basis sm:self-center">
            Gönderene iade
          </span>
          <div>
            <p className="font-semibold">{yanlisEvren.ad} bu adresi tanımıyor.</p>
            <p className="mt-1 text-lacivert-soluk">{mektup.ipucu || YEDEK_IPUCU}</p>
            {sonSonuc.deneme === 1 && !mektup.ozelMi && (
              <p className="mt-2 text-sm font-semibold text-kirmizi-koyu">
                İlk deneme bonusu (+{ILK_DENEME_BONUSU} XP) kaçtı.
              </p>
            )}
          </div>
        </div>
      )}

      <form onSubmit={gonderildiginde} className="mt-8">
        <EvrenSecici
          ad={`teslimat-${mektup.kimlik}`}
          baslik="Hedef evren"
          basligiGizle
          deger={secilenKimlik}
          degistir={secilenKimligiAyarla}
          devreDisiKimlikler={yanlisKimlikler}
          izgaraSinifi="grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4"
        />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button type="submit" className="dugme dugme-ana" disabled={!secilenKimlik}>
            Pulu yapıştır ve gönder
          </button>
          {ilerleme.deneme > 0 && (
            <span className="text-sm text-lacivert-soluk">Şu ana kadar {ilerleme.deneme} deneme yaptın.</span>
          )}
        </div>
      </form>
    </section>
  )
}

/** teslim edilmis mektubun ozeti: damgali pul, kacinci denemede ve kac XP ile */
function TeslimOzeti({ mektup, ilerleme, yeniTeslim, siradakiMektup }) {
  const evren = evrenGetir(ilerleme.teslimEvreni)
  const ilkDeneme = ilerleme.deneme === 1
  const baslikOgesi = useRef(null)

  useEffect(() => {
    if (yeniTeslim) baslikOgesi.current?.focus()
  }, [yeniTeslim])

  const odul = mektup.ozelMi
    ? 'Kendi yazdığın mektuplar XP vermez.'
    : `+${ilerleme.kazanilanPuan} XP kazandın${ilkDeneme ? ', ilk deneme bonusu dahil' : ''}.`

  return (
    <section
      aria-labelledby="teslimat-basligi"
      className="mt-12 grid items-center gap-8 border-t-2 border-lacivert pt-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12 xl:mt-0"
    >
      <div className="pl-10 sm:pl-12">
        <PulYeri evren={evren} tarih={ilerleme.cozulme} boyut="buyuk" yeniTeslim={yeniTeslim} />
      </div>

      <div>
        <h2 id="teslimat-basligi" ref={baslikOgesi} tabIndex={-1} className="baslik-2 outline-none">
          Mektup {evren?.ad ?? ilerleme.teslimEvreni} evrenine ulaştı
        </h2>
        <p className="mt-2 text-lg text-lacivert-soluk">
          {ilerleme.deneme}. denemede teslim edildi. {odul}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {siradakiMektup ? (
            <Link to={`/mektup/${siradakiMektup.kimlik}`} state={{ ac: true }} className="dugme dugme-ana">
              Sıradaki mektubu aç: {siradakiMektup.baslik}
            </Link>
          ) : (
            !mektup.ozelMi && (
              <p className="w-full font-semibold">Bütün sistem mektupları teslim edildi. Zaman akışı dengede.</p>
            )
          )}
          <Link to="/posta-kutusu" className="dugme dugme-cizgili">
            Posta kutusuna dön
          </Link>
        </div>
      </div>
    </section>
  )
}

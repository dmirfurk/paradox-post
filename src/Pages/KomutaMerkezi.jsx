import { Link } from 'react-router'
import { useOyun } from '../Context/oyunBaglami.js'
import { Zarf } from '../Components/Zarf.jsx'
import { Karsilama } from './Karsilama.jsx'

// baslik ve altindaki aciklama ayni boyutta, ayrimi kalinlik ve renk yapar
const GIRIS_BOYUTU = 'text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.3]'

/**
 * oyuncunun masasi: siradaki zarf ve vardiya defteri. zarfin kendisi mektubu acan baglantidir.
 * ilk ziyarette masanin yerine atama yazisi (karsilama ekrani) acilir.
 */
export function KomutaMerkezi() {
  const { ilerlemeyiGetir, istatistik, siradakiMektubuBul, karsilandi } = useOyun()
  if (!karsilandi) return <Karsilama />

  const siradakiMektup = siradakiMektubuBul()
  const { simdiki, sonraki } = istatistik.rutbe

  const defter = [
    { etiket: 'Bekleyen mektup', deger: istatistik.bekleyenSayisi },
    { etiket: 'Teslim edilen', deger: `${istatistik.teslimSayisi} / ${istatistik.sistemSayisi}` },
    { etiket: 'Kazanılan XP', deger: istatistik.toplamPuan },
    { etiket: 'Senin yazdığın mektup', deger: istatistik.ozelSayisi },
  ]

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 2xl:grid-cols-[minmax(0,1fr)_24rem]">
      <section aria-labelledby="masa-basligi" className="max-w-2xl">
        <h1 id="masa-basligi" className={`${GIRIS_BOYUTU} font-baslik font-extrabold text-lacivert font-stretch-expanded`}>
          {siradakiMektup ? `Masanda ${istatistik.bekleyenSayisi} mektup bekliyor` : 'Masan boş'}
        </h1>
        <p className={`${GIRIS_BOYUTU} mt-1 text-lacivert-soluk`}>
          {siradakiMektup
            ? 'Her mektubun ulaşması gereken bir evren var. Zarfa dokunup aç, ipuçlarını oku ve doğru evrenin pulunu yapıştır.'
            : 'Bütün sistem mektupları teslim edildi, zaman akışı şimdilik dengede. Kendi mektubunu yazıp bir evrene saklayabilirsin.'}
        </p>

        {siradakiMektup ? (
          <div className="relative mt-10">
            {istatistik.bekleyenSayisi > 1 && (
              <div
                aria-hidden="true"
                className="ucak-postasi absolute inset-0 translate-x-3 translate-y-2 rotate-[2.5deg] shadow-zarf"
              />
            )}
            <Link
              to={`/mektup/${siradakiMektup.kimlik}`}
              state={{ ac: true }}
              aria-label={`Zarfı aç: ${siradakiMektup.baslik}`}
              className="group relative block -rotate-[1.2deg] shadow-zarf outline-offset-8 transition-transform duration-200 hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              <Zarf
                mektup={siradakiMektup}
                ilerleme={ilerlemeyiGetir(siradakiMektup.kimlik)}
                boyut="buyuk"
                baslikEtiketi="p"
              />
            </Link>
          </div>
        ) : (
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/mektup/yeni" className="dugme dugme-ana">
              Yeni mektup yaz
            </Link>
            <Link to="/posta-kutusu" className="dugme dugme-cizgili">
              Posta kutusu
            </Link>
          </div>
        )}
      </section>

      <aside aria-labelledby="defter-basligi" className="mektup-kagidi self-start px-6 pt-5 pb-6 shadow-sayfa">
        <h2 id="defter-basligi" className="baslik-3">
          Vardiya defteri
        </h2>
        <dl className="mt-4 space-y-3">
          {defter.map((satir) => (
            <div key={satir.etiket} className="flex items-baseline">
              <dt className="flex flex-1 items-baseline after:mx-2 after:flex-1 after:border-b-2 after:border-dotted after:border-lacivert/30 after:content-['']">
                {satir.etiket}
              </dt>
              <dd className="font-semibold tabular-nums">{satir.deger}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t-2 border-lacivert pt-4">
          <p className="text-sm text-lacivert-soluk">Rütben</p>
          <p className="baslik-3">{simdiki.unvan}</p>
          <p className="mt-1 text-sm text-lacivert-soluk">
            {sonraki
              ? `${sonraki.unvan} rütbesine ${sonraki.enAzPuan - istatistik.toplamPuan} XP kaldı.`
              : 'En yüksek rütbeye ulaştın.'}
          </p>
        </div>
      </aside>
    </div>
  )
}

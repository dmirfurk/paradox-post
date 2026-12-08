import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { aramaIcinSadelestir } from '../Utils/bicim.js'
import { SISTEM_MEKTUPLARI } from '../Data/mektuplar.js'
import { ZORLUKLAR } from '../Interfaces/mektup.js'
import { useBildirim } from '../Context/bildirimBaglami.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { MektupKarti } from '../Components/MektupKarti.jsx'
import { MektupSilmeOnayi } from '../Components/OnayPenceresi.jsx'
import { SayfaBasligi } from '../Components/SayfaBasligi.jsx'

const SISTEM_MEKTUP_SAYISI = SISTEM_MEKTUPLARI.length

const DURUM_SECENEKLERI = [
  { deger: 'hepsi', etiket: 'Tüm durumlar' },
  { deger: 'bekliyor', etiket: 'Bekleyen' },
  { deger: 'teslim', etiket: 'Teslim edilen' },
]

const ZORLUK_SECENEKLERI = [
  { deger: 'hepsi', etiket: 'Tüm zorluklar' },
  ...Object.entries(ZORLUKLAR).map(([deger, { etiket }]) => ({ deger, etiket })),
]

// genis ekranda bes sutuna kadar cikar
const ZARF_IZGARASI = 'grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'

/** adresteki deger listede yoksa varsayilani kullan (elle bozulmus adreslere karsi) */
function secenekSec(secenekler, deger) {
  return secenekler.some((secenek) => secenek.deger === deger) ? deger : 'hepsi'
}

/**
 * CRUD listeleme: butun mektuplar, arama ve filtrelerle.
 * filtreler adres cubugunda tutulur (?ara=...&durum=...&zorluk=...), boylece mektup sayfasindan geri donunce kaybolmaz.
 */
export function PostaKutusu() {
  const { mektuplar, ilerlemeyiGetir, mektupSil } = useOyun()
  const bildir = useBildirim()
  const [adresParametreleri, adresParametreleriniAyarla] = useSearchParams()
  const [silinecek, silinecegiAyarla] = useState(null)

  const arama = adresParametreleri.get('ara') ?? ''
  const durum = secenekSec(DURUM_SECENEKLERI, adresParametreleri.get('durum'))
  const zorluk = secenekSec(ZORLUK_SECENEKLERI, adresParametreleri.get('zorluk'))
  const filtreVar = arama.trim() !== '' || durum !== 'hepsi' || zorluk !== 'hepsi'

  const parametreyiGuncelle = (anahtar, deger) => {
    adresParametreleriniAyarla(
      (onceki) => {
        const yeni = new URLSearchParams(onceki)
        if (!deger || deger === 'hepsi') yeni.delete(anahtar)
        else yeni.set(anahtar, deger)
        return yeni
      },
      { replace: true },
    )
  }

  const aranan = aramaIcinSadelestir(arama)
  const uyuyorMu = (mektup) => {
    if (durum !== 'hepsi' && ilerlemeyiGetir(mektup.kimlik).durum !== durum) return false
    if (zorluk !== 'hepsi' && mektup.zorluk !== zorluk) return false
    if (!aranan) return true
    return [mektup.baslik, mektup.gonderen, mektup.alici].some((metin) => aramaIcinSadelestir(metin).includes(aranan))
  }

  const filtrelenen = mektuplar.filter(uyuyorMu)
  const sistemMektuplari = filtrelenen.filter((mektup) => !mektup.ozelMi)
  const ozelMektuplar = filtrelenen.filter((mektup) => mektup.ozelMi)
  const toplamOzel = mektuplar.length - SISTEM_MEKTUP_SAYISI
  const toplamBekleyen = mektuplar.filter((mektup) => ilerlemeyiGetir(mektup.kimlik).durum === 'bekliyor').length

  const silmeyiOnayla = () => {
    mektupSil(silinecek.kimlik)
    bildir(`“${silinecek.baslik}” silindi.`, 'tehlike')
    silinecegiAyarla(null)
  }

  return (
    <>
      <SayfaBasligi
        baslik="Posta kutusu"
        aciklama={`${mektuplar.length} mektup var, ${toplamBekleyen} tanesi teslim bekliyor. Bir zarfa tıklayınca zarf açılır.`}
        eylemler={
          <Link to="/mektup/yeni" className="dugme dugme-ana">
            Yeni mektup yaz
          </Link>
        }
      />

      <search className="block">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem_12rem] xl:grid-cols-[minmax(0,1fr)_16rem_16rem]">
          <div className="form-kutusu">
            <label htmlFor="posta-arama" className="text-sm font-semibold">
              Ara
            </label>
            <input
              id="posta-arama"
              type="search"
              className="form-girdisi"
              placeholder="Başlık, gönderen veya alıcı"
              value={arama}
              onChange={(olay) => parametreyiGuncelle('ara', olay.target.value)}
            />
          </div>
          <SecimKutusu
            kimlik="posta-durum"
            etiket="Durum"
            secenekler={DURUM_SECENEKLERI}
            deger={durum}
            degistir={(deger) => parametreyiGuncelle('durum', deger)}
          />
          <SecimKutusu
            kimlik="posta-zorluk"
            etiket="Zorluk"
            secenekler={ZORLUK_SECENEKLERI}
            deger={zorluk}
            degistir={(deger) => parametreyiGuncelle('zorluk', deger)}
          />
        </div>

        <div className="mt-3 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1">
          <p className="text-sm text-lacivert-soluk" aria-live="polite">
            {filtreVar ? `Filtrelere uyan ${filtrelenen.length} mektup var.` : ''}
          </p>
          {filtreVar && (
            <button
              type="button"
              className="metin-baglanti text-sm"
              onClick={() => adresParametreleriniAyarla({}, { replace: true })}
            >
              Filtreleri temizle
            </button>
          )}
        </div>
      </search>

      <section aria-labelledby="sistem-mektuplari-basligi" className="mt-10">
        <BolumBasligi kimlik="sistem-mektuplari-basligi" sayi={sistemMektuplari.length}>
          Sistem mektupları
        </BolumBasligi>
        {sistemMektuplari.length === 0 ? (
          <BosDurum>Bu filtrelere uyan sistem mektubu yok.</BosDurum>
        ) : (
          <ul className={ZARF_IZGARASI}>
            {sistemMektuplari.map((mektup) => (
              <li key={mektup.kimlik}>
                <MektupKarti mektup={mektup} ilerleme={ilerlemeyiGetir(mektup.kimlik)} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="ozel-mektuplar-basligi" className="mt-14">
        <BolumBasligi kimlik="ozel-mektuplar-basligi" sayi={ozelMektuplar.length}>
          Senin yazdığın mektuplar
        </BolumBasligi>
        {toplamOzel === 0 ? (
          <BosDurum>
            Henüz mektup yazmadın. Kendi görevini yazıp bir evrene saklamak için{' '}
            <Link to="/mektup/yeni" className="metin-baglanti">
              yeni bir mektup yaz
            </Link>
            .
          </BosDurum>
        ) : ozelMektuplar.length === 0 ? (
          <BosDurum>Bu filtrelere uyan mektubun yok.</BosDurum>
        ) : (
          <ul className={ZARF_IZGARASI}>
            {ozelMektuplar.map((mektup) => (
              <li key={mektup.kimlik}>
                <MektupKarti
                  mektup={mektup}
                  ilerleme={ilerlemeyiGetir(mektup.kimlik)}
                  eylemler={
                    <>
                      <Link
                        to={`/mektup/${mektup.kimlik}/duzenle`}
                        className="dugme dugme-cizgili dugme-kucuk"
                        aria-label={`“${mektup.baslik}” mektubunu düzenle`}
                      >
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        className="dugme dugme-tehlike dugme-kucuk"
                        aria-label={`“${mektup.baslik}” mektubunu sil`}
                        onClick={() => silinecegiAyarla(mektup)}
                      >
                        Sil
                      </button>
                    </>
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <MektupSilmeOnayi mektup={silinecek} onayla={silmeyiOnayla} vazgec={() => silinecegiAyarla(null)} />
    </>
  )
}

function BolumBasligi({ kimlik, sayi, children }) {
  return (
    <h2 id={kimlik} className="baslik-3 mb-5">
      {children} <span className="font-normal text-lacivert-soluk">({sayi})</span>
    </h2>
  )
}

function BosDurum({ children }) {
  return <p className="border-[1.5px] border-dashed border-lacivert/30 p-6 text-lacivert-soluk">{children}</p>
}

function SecimKutusu({ kimlik, etiket, secenekler, deger, degistir }) {
  return (
    <div className="form-kutusu">
      <label htmlFor={kimlik} className="text-sm font-semibold">
        {etiket}
      </label>
      <select
        id={kimlik}
        className="form-girdisi cursor-pointer"
        value={deger}
        onChange={(olay) => degistir(olay.target.value)}
      >
        {secenekler.map((secenek) => (
          <option key={secenek.deger} value={secenek.deger}>
            {secenek.etiket}
          </option>
        ))}
      </select>
    </div>
  )
}

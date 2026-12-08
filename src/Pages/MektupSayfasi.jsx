import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { tarihSaatBicimle } from '../Utils/bicim.js'
import { useBildirim } from '../Context/bildirimBaglami.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { MektupBulunamadi } from '../Components/BulunamadiUyarisi.jsx'
import { MuhurluZarf } from '../Components/MuhurluZarf.jsx'
import { MektupSilmeOnayi } from '../Components/OnayPenceresi.jsx'
import { TeslimatAlani } from '../Components/TeslimatAlani.jsx'
import { ZorlukEtiketi } from '../Components/ZorlukEtiketi.jsx'
import { hareketAzaltilmisMi, useZarfAsamasi } from '../Hooks/useZarfAsamasi.js'

/** CRUD listeleme: tek mektubun sayfasi. zarf kapaliysa once zarf, acilinca mektup ve teslimat alani gorunur. */
export function MektupSayfasi() {
  const { mektupKimligi } = useParams()
  const { mektuplar } = useOyun()
  const mektup = mektuplar.find((oge) => oge.kimlik === mektupKimligi)

  if (!mektup) return <MektupBulunamadi />

  // key: baska bir mektuba gecilince zarf durumu sifirlanir
  return <MektupGorunumu key={mektup.kimlik} mektup={mektup} />
}

function MektupGorunumu({ mektup }) {
  const { ilerlemeyiGetir, mektupSil, acilanMektuplar, mektubuAcildiIsaretle } = useOyun()
  const bildir = useBildirim()
  const yonlendir = useNavigate()
  const konum = useLocation()
  const [onayAcik, onayAcikAyarla] = useState(false)

  // teslim edilmis ya da bu oturumda acilmis mektup acik gelir, posta kutusundan gelindiyse zarf hemen acilir
  const { asama, ac, acilisiBitir, baslikOgesi } = useZarfAsamasi(() => {
    if (ilerlemeyiGetir(mektup.kimlik).durum === 'teslim' || acilanMektuplar.has(mektup.kimlik)) return 'acik'
    if (konum.state?.ac) return hareketAzaltilmisMi() ? 'acik' : 'aciliyor'
    return 'kapali'
  })

  useEffect(() => {
    if (asama === 'acik') mektubuAcildiIsaretle(mektup.kimlik)
  }, [asama, mektup.kimlik, mektubuAcildiIsaretle])

  const silmeyiOnayla = () => {
    onayAcikAyarla(false)
    mektupSil(mektup.kimlik)
    bildir(`“${mektup.baslik}” silindi.`, 'tehlike')
    yonlendir('/posta-kutusu')
  }

  const geriBaglantisi = (
    <Link to="/posta-kutusu" className="metin-baglanti text-sm">
      Posta kutusuna dön
    </Link>
  )

  if (asama !== 'acik') {
    return (
      <>
        {geriBaglantisi}
        <div className="mt-6">
          <MuhurluZarf baslik={mektup.baslik} mektup={mektup} asama={asama} ac={ac} acildi={acilisiBitir}>
            <p className="mt-3 text-lg text-lacivert-soluk">
              {mektup.gonderen} tarafından {mektup.alici} adına gönderildi.
            </p>
            <ZorlukEtiketi mektup={mektup} sinif="mt-4" />
          </MuhurluZarf>
        </div>
      </>
    )
  }

  return (
    <>
      {geriBaglantisi}

      <div className="mt-6 grid gap-12 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:items-start xl:gap-14">
        <div>
          <article className="mektup-kagidi px-6 py-8 shadow-sayfa motion-safe:animate-mektup-giris sm:px-12 sm:py-12">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
              <dl className="font-mektup text-[15px] leading-7">
                <div>
                  <dt className="inline">Kimden: </dt>
                  <dd className="inline font-bold">{mektup.gonderen}</dd>
                </div>
                <div>
                  <dt className="inline">Kime: </dt>
                  <dd className="inline font-bold">{mektup.alici}</dd>
                </div>
              </dl>
              <p className="text-sm text-lacivert-soluk">{mektup.ozelMi ? 'Senin mektubun' : `Kayıt ${mektup.kimlik}`}</p>
            </div>

            <h1 ref={baslikOgesi} tabIndex={-1} className="baslik-1 mt-8 outline-none">
              {mektup.baslik}
            </h1>
            <p className="cizgili mt-6 max-w-[62ch] pb-px font-mektup text-lg/[34px] whitespace-pre-line">
              {mektup.metin}
            </p>
            <p className="mt-8 text-right font-mektup text-lg italic">{mektup.gonderen}</p>
          </article>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <ZorlukEtiketi mektup={mektup} bonusuGoster />
              {mektup.ozelMi && mektup.guncellenme && (
                <p className="text-sm text-lacivert-soluk">
                  {mektup.guncellenme !== mektup.olusturulma ? 'Son düzenleme' : 'Yazıldı'}:{' '}
                  {tarihSaatBicimle(mektup.guncellenme)}
                </p>
              )}
            </div>

            {mektup.ozelMi && (
              <div className="flex gap-2">
                <Link to={`/mektup/${mektup.kimlik}/duzenle`} className="dugme dugme-cizgili dugme-kucuk">
                  Düzenle
                </Link>
                <button type="button" className="dugme dugme-tehlike dugme-kucuk" onClick={() => onayAcikAyarla(true)}>
                  Sil
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="xl:sticky xl:top-24">
          <TeslimatAlani mektup={mektup} />
        </div>
      </div>

      {mektup.ozelMi && (
        <MektupSilmeOnayi mektup={onayAcik ? mektup : null} onayla={silmeyiOnayla} vazgec={() => onayAcikAyarla(false)} />
      )}
    </>
  )
}

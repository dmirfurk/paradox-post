import { Link, useNavigate } from 'react-router'
import { uzunTarihBicimle } from '../Utils/bicim.js'
import { ILK_DENEME_BONUSU, ZORLUKLAR } from '../Interfaces/mektup.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { useSaat } from '../Context/saatBaglami.js'
import { ZarfArkasi } from '../Components/ZarfArkasi.jsx'
import { useZarfAsamasi } from '../Hooks/useZarfAsamasi.js'

const ATAMA_ZARFI = {
  ozelMi: false,
  gonderen: 'Zamanlararası Posta İdaresi',
  metin: 'Sayın Yeni Postacı, paralel evrenler arasındaki posta hattı yeniden açıldı.',
}

// "20, 35 ya da 50"
const ODULLER = Object.values(ZORLUKLAR)
  .map((zorluk) => zorluk.temelPuan)
  .join(', ')
  .replace(/, (\d+)$/, ' ya da $1')

/**
 * karsilama ekrani: idare'den gelen atama yazisi. ilk ziyarette komuta merkezinin yerine acilir.
 * kapaliyken zarfin kendisi dugmedir ve acilmayi beklerken kipirdar (hareket azaltma tercihinde durur).
 * yenidenOkuma: alt bilgideki baglantidan acilinca zarf dogrudan acik gelir.
 */
export function Karsilama({ yenidenOkuma = false }) {
  const { istatistik, karsilandiIsaretle } = useOyun()
  const { simdi } = useSaat()
  const yonlendir = useNavigate()
  const { asama, ac, acilisiBitir, baslikOgesi } = useZarfAsamasi(yenidenOkuma ? 'acik' : 'kapali')

  const vardiyayaBasla = () => {
    karsilandiIsaretle()
    window.scrollTo(0, 0)
    yonlendir('/')
  }

  if (asama !== 'acik') {
    const aciliyor = asama === 'aciliyor'

    const tusaBasildiginda = (olay) => {
      if (aciliyor || (olay.key !== 'Enter' && olay.key !== ' ')) return
      olay.preventDefault()
      ac()
    }

    return (
      <section aria-labelledby="karsilama-basligi" className="flex flex-col items-center pt-2 text-center sm:pt-6">
        <div className={`max-w-2xl transition-opacity duration-300 ${aciliyor ? 'opacity-0' : ''}`}>
          <h1 id="karsilama-basligi" className="baslik-1">
            Sana bir zarf var
          </h1>
          <p className="mt-3 text-lg text-lacivert-soluk">
            Zamanlararası Posta İdaresi adına mühürlü bir zarf bıraktı. İlk vardiyan bu zarfı açınca başlıyor.
            Açmak için zarfa dokun.
          </p>
        </div>

        <div
          role="button"
          tabIndex={aciliyor ? -1 : 0}
          aria-label="Zarfı aç"
          aria-disabled={aciliyor || undefined}
          onClick={aciliyor ? undefined : ac}
          onKeyDown={tusaBasildiginda}
          className={`mt-10 w-full max-w-[clamp(18rem,calc((100dvh-22rem)*1.6),42rem)] text-left outline-offset-8 focus-visible:outline-2 focus-visible:outline-lacivert sm:mt-12 ${
            aciliyor ? '' : 'cursor-pointer'
          }`}
        >
          <div className={`motion-safe:animate-zarf-bekleme ${aciliyor ? '[animation-play-state:paused]' : ''}`}>
            <ZarfArkasi mektup={ATAMA_ZARFI} aciliyor={aciliyor} bekliyor acildi={acilisiBitir} ustBoslukSinifi="" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <article className="mektup-kagidi px-6 py-8 shadow-sayfa motion-safe:animate-mektup-giris sm:px-12 sm:py-12 lg:px-16">
      <header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-2 border-b-2 border-lacivert pb-5">
        <div>
          <p className="font-baslik text-lg font-extrabold font-stretch-expanded">Zamanlararası Posta İdaresi</p>
          <p className="text-sm text-lacivert-soluk">Personel ve atamalar bürosu</p>
        </div>
        <p className="font-mektup text-[15px]">{uzunTarihBicimle(simdi())}</p>
      </header>

      <h1 ref={baslikOgesi} tabIndex={-1} className="baslik-1 mt-8 outline-none">
        Atama yazısı
      </h1>

      <div className="cizgili mt-6 max-w-[68ch] space-y-[34px] font-mektup text-lg/[34px]">
        <p>Sayın Yeni Postacı,</p>
        <p>
          Paralel evrenler arasındaki posta hattı yeniden açıldı ve bu hattın yeni postacısı sensin. Masana farklı
          zaman çizgilerinden {istatistik.sistemSayisi} mektup bırakıldı. Her birinin ulaşması gereken tek bir evren var.
        </p>
        <p>Her mektupta görevin aynı:</p>
        <ol className="list-decimal pl-8">
          <li>Zarfı aç ve mektubu baştan sona oku.</li>
          <li>Mektuptaki ipuçlarını Evren atlasıyla karşılaştır.</li>
          <li>Doğru evrenin pulunu yapıştır ve mektubu gönder.</li>
        </ol>
        <p>
          Doğru teslimat, mektubun zorluğuna göre {ODULLER} XP kazandırır. İlk denemede bulursan +{ILK_DENEME_BONUSU}{' '}
          XP daha senin. Yanlış adrese giden mektup sana bir ipucuyla geri döner. XP biriktikçe rütben yükselir.
        </p>
        <p>Dilersen kendi mektuplarını da yazıp bir evrene saklayabilirsin.</p>
        <p className="text-right italic">Baş Postacı</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 border-t-2 border-lacivert pt-7">
        {yenidenOkuma ? (
          <Link to="/" className="dugme dugme-ana">
            Komuta merkezine dön
          </Link>
        ) : (
          <button type="button" className="dugme dugme-ana" onClick={vardiyayaBasla}>
            Vardiyaya başla
          </button>
        )}
        <Link to="/evren-atlasi" className="metin-baglanti">
          Önce evren atlasına bak
        </Link>
      </div>
    </article>
  )
}

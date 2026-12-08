import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Amblem } from './Amblem.jsx'
import { IdareSaati } from './IdareSaati.jsx'
import { RutbeGostergesi } from './RutbeGostergesi.jsx'

const MENU_OGELERI = [
  { adres: '/', etiket: 'Komuta merkezi', tamEslesme: true },
  // mektup sayfasi ve formlari da posta kutusunun parcasi sayilir
  { adres: '/posta-kutusu', etiket: 'Posta kutusu', ayricaAktif: '/mektup' },
  { adres: '/evren-atlasi', etiket: 'Evren atlası' },
]

/** butun sayfalarin cercevesi: ust serit (amblem, menu, saat, rutbe), icerik ve alt bilgi */
export function Cerceve() {
  const { pathname: yol } = useLocation()

  // sayfa degisince en uste kaydir
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [yol])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-kagit focus:px-4 focus:py-2 focus:font-semibold focus:text-lacivert"
      >
        İçeriğe geç
      </a>

      <header className="koyu-zemin bg-lacivert text-white lg:sticky lg:top-0 lg:z-30">
        <div className="flex h-16 items-center gap-6 px-4 sm:px-6 lg:px-10 xl:gap-8">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <Amblem />
            <span className="leading-none">
              <span className="block font-baslik text-[17px] font-extrabold font-stretch-expanded">Paradox Post</span>
              <span className="mt-1 hidden text-xs text-white/65 sm:block">Zamanlararası Posta İdaresi</span>
            </span>
          </Link>

          <AnaMenu yol={yol} sinif="hidden h-full lg:block" />

          <div className="ml-auto flex items-center gap-4 xl:gap-5">
            <IdareSaati sinif="hidden sm:block" />
            <div aria-hidden="true" className="hidden h-8 w-px bg-white/15 sm:block" />
            <RutbeGostergesi />
          </div>
        </div>

        <AnaMenu yol={yol} sinif="border-t border-white/10 lg:hidden" sikisik />

        <div className="ucak-postasi h-2" aria-hidden="true" />
      </header>

      <main id="icerik" tabIndex={-1} className="w-full flex-1 px-4 py-8 outline-none sm:px-6 lg:px-10 lg:py-12">
        <Outlet />
      </main>

      <footer className="flex justify-end px-4 pb-8 text-sm text-lacivert-soluk sm:px-6 lg:px-10">
        <Link to="/atama-yazisi" className="metin-baglanti font-normal">
          Atama yazısını yeniden oku
        </Link>
      </footer>
    </div>
  )
}

/** masaustunde seridin icinde, mobilde amblemin altinda uc esit sekme */
function AnaMenu({ yol, sinif, sikisik = false }) {
  return (
    <nav aria-label="Ana menü" className={sinif}>
      <ul className={sikisik ? 'grid grid-cols-3' : 'flex h-full gap-1'}>
        {MENU_OGELERI.map((oge) => (
          <li key={oge.adres} className={sikisik ? '' : 'h-full'}>
            <NavLink
              to={oge.adres}
              end={oge.tamEslesme}
              className={({ isActive: eslesti }) => {
                const aktif = eslesti || (oge.ayricaAktif && yol.startsWith(oge.ayricaAktif))
                return [
                  'relative flex h-full items-center justify-center font-semibold whitespace-nowrap transition-colors',
                  'after:absolute after:bottom-0 after:h-[3px] after:content-[""]',
                  sikisik ? 'py-3 text-sm after:inset-x-4' : 'px-3 text-[15px] after:inset-x-3',
                  aktif ? 'text-white after:bg-kirmizi' : 'text-white/70 after:bg-transparent hover:text-white',
                ].join(' ')
              }}
            >
              {oge.etiket}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

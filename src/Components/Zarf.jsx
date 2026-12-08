import { evrenGetir } from '../Data/evrenler.js'
import { PostaDamgasi } from './PostaDamgasi.jsx'
import { Pul } from './Pul.jsx'
import { ZorlukEtiketi } from './ZorlukEtiketi.jsx'

/** zarfin on yuzu: gonderen, pul yeri, baslik, alici ve zorluk. sistem mektuplari ucak postasi, ozel mektuplar kraft zarfta. */
export function Zarf({ mektup, ilerleme, boyut = 'kart', baslikEtiketi: Baslik = 'h3' }) {
  const evren = ilerleme.durum === 'teslim' ? evrenGetir(ilerleme.teslimEvreni) : null
  const buyuk = boyut === 'buyuk'

  return (
    <div className={`h-full ${mektup.ozelMi ? 'bg-saman-koyu p-[2px]' : 'ucak-postasi'} ${buyuk ? 'p-[10px]' : 'p-[7px]'}`}>
      <div
        className={`flex h-full flex-col ${mektup.ozelMi ? 'bg-saman' : 'bg-kagit'} ${
          buyuk ? 'p-6 sm:p-8' : 'p-4 sm:p-5'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 pt-1">
            <p className="truncate font-mektup text-[15px]">{mektup.gonderen}</p>
            <p className="mt-0.5 text-xs text-lacivert-soluk">
              {mektup.ozelMi ? 'Senin mektubun' : `Kayıt ${mektup.kimlik}`}
            </p>
          </div>
          <PulYeri evren={evren} tarih={ilerleme.cozulme} boyut={buyuk ? 'orta' : 'kucuk'} />
        </div>

        <Baslik
          className={`${buyuk ? 'baslik-2 mt-10' : 'baslik-3 mt-6'} decoration-2 underline-offset-4 group-hover:underline`}
        >
          {mektup.baslik}
        </Baslik>
        <p className="mt-1 font-mektup text-[15px]">Kime: {mektup.alici}</p>

        <div className={`mt-auto ${buyuk ? 'pt-8' : 'pt-5'}`}>
          <ZorlukEtiketi mektup={mektup} />
        </div>
      </div>
    </div>
  )
}

const PUL_YERI_GENISLIKLERI = { kucuk: 'w-14', orta: 'w-16', buyuk: 'w-24 sm:w-28' }

/** teslim edilmemis mektupta kesik cizgili bos alan, teslim edilende damgali pul */
export function PulYeri({ evren, tarih, boyut = 'kucuk', yeniTeslim = false }) {
  const genislik = PUL_YERI_GENISLIKLERI[boyut] ?? PUL_YERI_GENISLIKLERI.kucuk

  if (!evren) {
    return (
      <div
        className={`${genislik} grid aspect-[4/5] shrink-0 place-items-center border-[1.5px] border-dashed border-lacivert/35 text-center text-[11px] leading-tight text-lacivert-soluk`}
      >
        <span aria-hidden="true">
          Pul
          <br />
          yeri
        </span>
        <span className="sr-only">Henüz teslim edilmedi</span>
      </div>
    )
  }

  return (
    <div className={`relative ${genislik} shrink-0`}>
      <Pul evren={evren} kucuk={boyut !== 'buyuk'} />
      <PostaDamgasi
        evren={evren}
        tarih={tarih}
        canlandir={yeniTeslim}
        sinif="pointer-events-none absolute top-[22%] left-[-86%] w-[160%]"
      />
      <span className="sr-only">{evren.ad} evrenine teslim edildi</span>
    </div>
  )
}

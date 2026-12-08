import { useEffect, useState } from 'react'
import { saatBicimle } from '../Utils/bicim.js'
import { useSaat } from '../Context/saatBaglami.js'

/** fareyle uzerine gelince saatin nereden alindigini anlatir */
const ACIKLAMALAR = {
  yukleniyor: "Saat, timeapi.io'dan alınıyor.",
  sunucu: "Türkiye saati, timeapi.io'dan alındı. Teslim tarihleri bu saate göre basılır.",
  cihaz: "timeapi.io'ya şu an ulaşılamıyor. Saat ve teslim tarihleri bu cihazın saatinden alınıyor.",
}

/**
 * ust seritteki saat (saat:dakika). saniyede bir kontrol edilir ama state'te bicimlenmis metin tutuldugu icin
 * yalnizca dakika degisince yeniden cizilir.
 */
export function IdareSaati({ sinif = '' }) {
  const { simdi, kaynak } = useSaat()
  const [metin, metniAyarla] = useState(() => saatBicimle(simdi()))

  useEffect(() => {
    const guncelle = () => metniAyarla(saatBicimle(simdi()))
    // servisten fark gelince beklemeden guncelle, sonra saniyede bir kontrol et
    const ilk = setTimeout(guncelle, 0)
    const aralik = setInterval(guncelle, 1000)
    return () => {
      clearTimeout(ilk)
      clearInterval(aralik)
    }
  }, [simdi])

  const yukleniyor = kaynak === 'yukleniyor'

  return (
    <div className={`leading-none whitespace-nowrap ${sinif}`} title={ACIKLAMALAR[kaynak]} aria-busy={yukleniyor || undefined}>
      <p className="text-xs text-white/65">{kaynak === 'cihaz' ? 'Cihaz saati' : 'İdare saati'}</p>
      <p className="mt-1 font-baslik text-[17px] font-bold tabular-nums font-stretch-semi-expanded">
        {yukleniyor ? (
          <span aria-label="Saat alınıyor">--:--</span>
        ) : (
          <time dateTime={metin}>{metin}</time>
        )}
      </p>
    </div>
  )
}

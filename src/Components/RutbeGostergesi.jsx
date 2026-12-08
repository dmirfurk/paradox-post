import { useOyun } from '../Context/oyunBaglami.js'

/** ust seritteki rutbe adi, toplam XP ve sonraki rutbeye ilerleme cubugu */
export function RutbeGostergesi() {
  const { istatistik } = useOyun()
  const { simdiki, sonraki, ilerleme } = istatistik.rutbe

  const degerMetni = sonraki
    ? `${istatistik.toplamPuan} XP. ${sonraki.unvan} rütbesi ${sonraki.enAzPuan} XP'de.`
    : `${istatistik.toplamPuan} XP. En yüksek rütbedesin.`

  return (
    <div className="w-32 sm:w-52">
      <p className="flex items-baseline justify-between gap-3 text-sm leading-none">
        <span className="truncate font-semibold">
          <span className="sm:hidden">Seviye {simdiki.seviye}</span>
          <span className="hidden sm:inline">{simdiki.unvan}</span>
        </span>
        <span className="shrink-0 tabular-nums text-white/75">{istatistik.toplamPuan} XP</span>
      </p>
      <div
        className="mt-2 h-1 bg-white/20"
        role="progressbar"
        aria-label={`Rütbe: ${simdiki.unvan}. Sonraki rütbeye ilerleme`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(ilerleme * 100)}
        aria-valuetext={degerMetni}
      >
        <div className="h-full bg-pirinc transition-[width] duration-500" style={{ width: `${ilerleme * 100}%` }} />
      </div>
    </div>
  )
}

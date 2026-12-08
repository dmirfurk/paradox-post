import { EvrenCizimi } from './EvrenCizimi.jsx'

/** evrenin tirtikli pulu. kucuk pullarda yalnizca cizim gorunur. */
export function Pul({ evren, kucuk = false }) {
  return (
    <span aria-hidden="true" className="block drop-shadow-[0_1px_1.5px_rgb(28_42_77/0.35)]">
      <span className={`pul-tirtik block ${kucuk ? 'pul-tirtik-kucuk' : ''}`}>
        <span
          className={`@container flex aspect-[4/5] flex-col items-center justify-between text-white ${evren.tema.dolgu} ${
            kucuk ? 'p-[12%]' : 'px-[8%] pt-[10%] pb-[11%]'
          }`}
        >
          {!kucuk && (
            <span className="text-[8cqw] leading-none font-semibold tracking-[0.04em] whitespace-nowrap">
              Paradox Post
            </span>
          )}
          <EvrenCizimi kimlik={evren.kimlik} sinif={kucuk ? 'my-auto w-full' : 'w-[80%]'} />
          {!kucuk && (
            <span className="font-baslik text-[11cqw] leading-none font-extrabold whitespace-nowrap font-stretch-expanded">
              {evren.ad}
            </span>
          )}
        </span>
      </span>
    </span>
  )
}

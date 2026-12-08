/**
 * zarfin arka yuzu ve acilma hareketi: kapak acilir, muhur kaybolur, mektup kagidi zarftan yukselir.
 * bekliyor: karsilama ekranindaki zarf acilmayi beklerken kapagi aralanir ve muhru nabiz atar.
 */
export function ZarfArkasi({
  mektup,
  aciliyor,
  bekliyor = false,
  ac,
  acildi,
  ustBoslukSinifi = 'pt-[24%] md:pt-[30%]',
}) {
  const ozel = mektup.ozelMi
  const beklemede = bekliyor && !aciliyor

  const hareketBittiginde = (olay) => {
    if (olay.target === olay.currentTarget && olay.animationName === 'kagit-yukselis') acildi()
  }

  return (
    <div className={`w-full ${ustBoslukSinifi}`}>
      <div
        className={`relative [perspective:1400px] ${aciliyor ? '' : 'cursor-pointer'}`}
        onClick={aciliyor ? undefined : ac}
        aria-hidden="true"
      >
        <div
          onAnimationEnd={hareketBittiginde}
          className={`mektup-kagidi absolute inset-x-[6%] top-[5%] z-10 h-[90%] px-[6%] py-[5%] shadow-sm ${
            aciliyor ? 'animate-kagit-yukselis' : ''
          }`}
        >
          <p className="line-clamp-3 font-mektup text-[clamp(0.75rem,1.5vw,0.95rem)] leading-relaxed text-lacivert/80">
            {mektup.metin}
          </p>
        </div>

        <div className={`relative z-20 aspect-[16/10] p-[8px] shadow-zarf ${ozel ? 'bg-saman-koyu' : 'ucak-postasi'}`}>
          <div className={`relative h-full ${ozel ? 'bg-saman' : 'bg-kagit'}`}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d="M0 0H100L50 50Z" fill="rgb(28 42 77 / 0.1)" />
              <path
                d="M0 100 50 50 100 100"
                fill="none"
                stroke="rgb(28 42 77 / 0.2)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <p className="absolute right-[6%] bottom-[7%] left-[6%] font-mektup text-sm">Gönderen: {mektup.gonderen}</p>
          </div>
        </div>

        <div
          className={`absolute inset-x-0 top-0 z-30 h-1/2 origin-top ${
            aciliyor ? 'animate-kapak-acilis' : beklemede ? 'motion-safe:animate-kapak-aralanma' : ''
          }`}
        >
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="size-full overflow-visible">
            <path
              d="M0 0H100L50 50Z"
              fill={ozel ? '#d8bf94' : '#eef2f6'}
              stroke="rgb(28 42 77 / 0.25)"
              strokeWidth="1"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            className={`absolute bottom-0 left-1/2 grid size-[clamp(2.5rem,7vw,3.5rem)] -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-kirmizi font-baslik text-[clamp(0.8rem,2vw,1rem)] font-extrabold text-white shadow-[inset_0_0_0_3px_rgb(0_0_0/0.12),0_2px_4px_rgb(28_42_77/0.35)] font-stretch-expanded transition-opacity duration-150 ${
              aciliyor ? 'opacity-0' : beklemede ? 'motion-safe:animate-muhur-nabzi' : ''
            }`}
          >
            PP
          </span>
        </div>
      </div>
    </div>
  )
}

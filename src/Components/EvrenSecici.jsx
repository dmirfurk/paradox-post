import { EVRENLER } from '../Data/evrenler.js'
import { Pul } from './Pul.jsx'

/**
 * dort evrenden birini sectiren pul dizisi.
 * hem mektup formunda (hedef evren) hem teslimat alaninda kullanilir.
 * secilen pul hafifce kalkar ve cercevelenir; denenip reddedilen pul "iade" damgasi alir.
 */
export function EvrenSecici({
  ad,
  baslik,
  basligiGizle = false,
  deger,
  degistir,
  devreDisiKimlikler = [],
  ilkSecenekKimligi,
  gecersiz = false,
  aciklamaKimligi,
  izgaraSinifi = 'grid-cols-2 sm:grid-cols-4',
}) {
  return (
    <fieldset aria-describedby={aciklamaKimligi}>
      <legend className={basligiGizle ? 'sr-only' : 'mb-3 text-sm font-semibold'}>{baslik}</legend>

      <div className={`grid gap-x-5 gap-y-6 ${izgaraSinifi}`}>
        {EVRENLER.map((evren, sira) => {
          const devreDisi = devreDisiKimlikler.includes(evren.kimlik)

          return (
            <label
              key={evren.kimlik}
              className={`relative block text-center ${devreDisi ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <input
                type="radio"
                name={ad}
                value={evren.kimlik}
                checked={deger === evren.kimlik}
                disabled={devreDisi}
                onChange={() => degistir(evren.kimlik)}
                id={sira === 0 ? ilkSecenekKimligi : undefined}
                aria-invalid={gecersiz || undefined}
                className="peer sr-only"
              />
              <span
                className={[
                  'mx-auto block w-full max-w-[8.5rem] outline-offset-[6px] transition-transform duration-200',
                  'peer-checked:-translate-y-1.5 peer-checked:-rotate-2 peer-checked:outline-[3px] peer-checked:outline-lacivert peer-checked:outline-solid',
                  'peer-focus-visible:outline-2 peer-focus-visible:outline-lacivert peer-focus-visible:outline-dashed',
                  'peer-disabled:opacity-40 peer-disabled:grayscale',
                ].join(' ')}
              >
                <Pul evren={evren} />
              </span>
              <span className="sr-only">{evren.ad}: </span>
              <span className="mt-3 block text-sm text-lacivert-soluk">{evren.kisaTanim}</span>
              {devreDisi && (
                <span className="kase pointer-events-none absolute top-[28%] left-1/2 -translate-x-1/2 bg-kagit/85 text-xs">
                  İade<span className="sr-only">: bu adres denendi, yanlış</span>
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

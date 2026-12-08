import { useState } from 'react'
import { Link } from 'react-router'
import { MEKTUP_SINIRLARI, taslagiDogrula, ZORLUKLAR } from '../Interfaces/mektup.js'
import { EVREN_KIMLIKLERI } from '../Data/evrenler.js'
import { anahtariCikar } from '../Utils/nesne.js'
import { EvrenSecici } from './EvrenSecici.jsx'

// hata varsa odak bu siradaki ilk hatali alana gider
const ALAN_SIRASI = ['baslik', 'gonderen', 'alici', 'metin', 'hedefEvren', 'zorluk', 'ipucu']

/**
 * ozel mektup olusturma ve duzenleme formu. posta formu gibi etiketler kutularin icindedir.
 * @param {{
 *   ilkTaslak: import('../Interfaces/mektup.js').MektupTaslagi,
 *   gonderEtiketi: string,
 *   vazgecAdresi: string,
 *   gonder: (taslak: import('../Interfaces/mektup.js').MektupTaslagi) => void,
 *   uyari?: string,
 * }} ozellikler
 */
export function MektupFormu({ ilkTaslak, gonderEtiketi, vazgecAdresi, gonder, uyari }) {
  const [taslak, taslagiAyarla] = useState(ilkTaslak)
  const [hatalar, hatalariAyarla] = useState({})

  const alaniAyarla = (alan, deger) => {
    taslagiAyarla((onceki) => ({ ...onceki, [alan]: deger }))
    if (hatalar[alan]) hatalariAyarla((onceki) => anahtariCikar(onceki, alan))
  }

  const gonderildiginde = (olay) => {
    olay.preventDefault()
    const bulunan = taslagiDogrula(taslak, EVREN_KIMLIKLERI)
    const ilkHatali = ALAN_SIRASI.find((alan) => bulunan[alan])

    if (ilkHatali) {
      hatalariAyarla(bulunan)
      document.getElementById(`alan-${ilkHatali}`)?.focus()
      return
    }
    gonder(taslak)
  }

  const erisim = (alan, yardimVar = false) => ({
    id: `alan-${alan}`,
    'aria-invalid': hatalar[alan] ? true : undefined,
    'aria-describedby': hatalar[alan] ? `alan-${alan}-hata` : yardimVar ? `alan-${alan}-yardim` : undefined,
  })

  return (
    <form onSubmit={gonderildiginde} noValidate className="grid gap-7 xl:grid-cols-2 xl:gap-x-12">
      {uyari && <p className="border-l-4 border-pirinc bg-kagit px-4 py-3 xl:col-span-2">{uyari}</p>}

      <div className="space-y-7">
        <Alan alan="baslik" etiket="Başlık" hata={hatalar.baslik} sayac={taslak.baslik.length} sinir={MEKTUP_SINIRLARI.baslik}>
          <input
            {...erisim('baslik')}
            type="text"
            className="form-girdisi"
            value={taslak.baslik}
            maxLength={MEKTUP_SINIRLARI.baslik}
            placeholder="Ör. Saat 08:17"
            onChange={(olay) => alaniAyarla('baslik', olay.target.value)}
          />
        </Alan>

        <div className="grid gap-7 sm:grid-cols-2">
          <Alan
            alan="gonderen"
            etiket="Gönderen"
            hata={hatalar.gonderen}
            sayac={taslak.gonderen.length}
            sinir={MEKTUP_SINIRLARI.gonderen}
          >
            <input
              {...erisim('gonderen')}
              type="text"
              className="form-girdisi"
              value={taslak.gonderen}
              maxLength={MEKTUP_SINIRLARI.gonderen}
              placeholder="Ör. Gelecekteki Sen"
              onChange={(olay) => alaniAyarla('gonderen', olay.target.value)}
            />
          </Alan>
          <Alan alan="alici" etiket="Alıcı" hata={hatalar.alici} sayac={taslak.alici.length} sinir={MEKTUP_SINIRLARI.alici}>
            <input
              {...erisim('alici')}
              type="text"
              className="form-girdisi"
              value={taslak.alici}
              maxLength={MEKTUP_SINIRLARI.alici}
              placeholder="Ör. Geçmişteki Sen"
              onChange={(olay) => alaniAyarla('alici', olay.target.value)}
            />
          </Alan>
        </div>

        <Alan
          alan="metin"
          etiket="Mektup metni"
          hata={hatalar.metin}
          sayac={taslak.metin.length}
          sinir={MEKTUP_SINIRLARI.metin}
          yardim="İpuçlarını metnin içine gizle. Doğru evreni en az iki anlamlı ipucu desteklemeli."
        >
          <textarea
            {...erisim('metin', true)}
            rows={7}
            className="form-girdisi resize-y font-mektup text-[17px] leading-7"
            value={taslak.metin}
            maxLength={MEKTUP_SINIRLARI.metin}
            placeholder="Bu şehirde bütün ekranlar aynı saati gösteriyor..."
            onChange={(olay) => alaniAyarla('metin', olay.target.value)}
          />
        </Alan>
      </div>

      <div className="space-y-7">
        <div>
          <EvrenSecici
            ad="hedefEvren"
            baslik="Hedef evrenin pulu"
            deger={taslak.hedefEvren}
            degistir={(kimlik) => alaniAyarla('hedefEvren', kimlik)}
            ilkSecenekKimligi="alan-hedefEvren"
            gecersiz={Boolean(hatalar.hedefEvren)}
            aciklamaKimligi={hatalar.hedefEvren ? 'alan-hedefEvren-hata' : 'alan-hedefEvren-yardim'}
          />
          <AlanMesaji
            alan="hedefEvren"
            hata={hatalar.hedefEvren}
            yardim="Doğru cevap, mektup teslim edilene kadar hiçbir yerde görünmez."
          />
        </div>

        <fieldset aria-describedby="alan-zorluk-yardim">
          <legend className="mb-3 text-sm font-semibold">Zorluk</legend>
          <div className="inline-flex border-[1.5px] border-lacivert bg-kagit">
            {Object.entries(ZORLUKLAR).map(([anahtar, zorluk], sira) => (
              <label
                key={anahtar}
                className={`cursor-pointer px-5 py-2 text-[15px] font-semibold transition-colors outline-offset-2 hover:bg-gok has-checked:bg-lacivert has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-lacivert ${
                  sira > 0 ? 'border-l-[1.5px] border-lacivert' : ''
                }`}
              >
                <input
                  type="radio"
                  name="zorluk"
                  value={anahtar}
                  checked={taslak.zorluk === anahtar}
                  onChange={() => alaniAyarla('zorluk', anahtar)}
                  id={sira === 0 ? 'alan-zorluk' : undefined}
                  className="sr-only"
                />
                {zorluk.etiket}
              </label>
            ))}
          </div>
          <p id="alan-zorluk-yardim" className="mt-2 text-sm text-lacivert-soluk">
            Yazdığın mektuplar XP vermez. Zorluk, mektubu okuyan için bir işarettir.
          </p>
        </fieldset>

        <Alan
          alan="ipucu"
          etiket="Yanlış cevapta gösterilecek ipucu"
          istegeBagli
          hata={hatalar.ipucu}
          sayac={taslak.ipucu.length}
          sinir={MEKTUP_SINIRLARI.ipucu}
          yardim="Cevabı doğrudan söyleme, okuyanı doğru ayrıntıya yönlendir."
        >
          <textarea
            {...erisim('ipucu', true)}
            rows={2}
            className="form-girdisi resize-y"
            value={taslak.ipucu}
            maxLength={MEKTUP_SINIRLARI.ipucu}
            placeholder="Ör. Hiç sönmeyen ışıklar hangi dünyaya ait olabilir?"
            onChange={(olay) => alaniAyarla('ipucu', olay.target.value)}
          />
        </Alan>
      </div>

      <div className="flex flex-wrap gap-3 border-t-2 border-lacivert pt-7 xl:col-span-2">
        <button type="submit" className="dugme dugme-ana">
          {gonderEtiketi}
        </button>
        <Link to={vazgecAdresi} className="dugme dugme-cizgili">
          Vazgeç
        </Link>
      </div>
    </form>
  )
}

/** etiketi, karakter sayaci ve hata/yardim mesaji olan form alani */
function Alan({ alan, etiket, istegeBagli = false, hata, sayac, sinir, yardim, children }) {
  return (
    <div>
      <div className="form-kutusu" data-gecersiz={Boolean(hata)}>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={`alan-${alan}`} className="text-sm font-semibold">
            {etiket}
            {istegeBagli && <span className="font-normal text-lacivert-soluk"> (isteğe bağlı)</span>}
          </label>
          <span className="text-xs tabular-nums text-lacivert-soluk" aria-hidden="true">
            {sayac}/{sinir}
          </span>
        </div>
        {children}
      </div>
      <AlanMesaji alan={alan} hata={hata} yardim={yardim} />
    </div>
  )
}

function AlanMesaji({ alan, hata, yardim }) {
  if (hata) {
    return (
      <p id={`alan-${alan}-hata`} className="mt-2 text-sm font-semibold text-kirmizi-koyu">
        {hata}
      </p>
    )
  }
  if (!yardim) return null
  return (
    <p id={`alan-${alan}-yardim`} className="mt-2 text-sm text-lacivert-soluk">
      {yardim}
    </p>
  )
}

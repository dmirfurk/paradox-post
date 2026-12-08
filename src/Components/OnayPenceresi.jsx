import { useEffect, useRef } from 'react'

/** silme gibi geri alinamaz islemler icin onay penceresi (yerlesik <dialog>) */
function OnayPenceresi({ acik, baslik, aciklama, onayEtiketi, onayla, vazgec }) {
  const pencereOgesi = useRef(null)

  useEffect(() => {
    const pencere = pencereOgesi.current
    if (!pencere) return
    if (acik && !pencere.open) pencere.showModal()
    if (!acik && pencere.open) pencere.close()
  }, [acik])

  const iptalEdildiginde = (olay) => {
    olay.preventDefault()
    vazgec()
  }

  const arkaPlanaTiklandiginda = (olay) => {
    if (olay.target === pencereOgesi.current) vazgec()
  }

  return (
    <dialog
      ref={pencereOgesi}
      onCancel={iptalEdildiginde}
      onClick={arkaPlanaTiklandiginda}
      aria-labelledby="onay-basligi"
      aria-describedby="onay-aciklamasi"
      className="m-auto w-[min(28rem,calc(100%-2rem))] bg-kagit p-0 text-lacivert shadow-[0_30px_60px_-24px_rgb(28_42_77/0.7)] backdrop:bg-lacivert/60"
    >
      <div className="ucak-postasi h-2" aria-hidden="true" />
      <div className="p-6">
        <h2 id="onay-basligi" className="baslik-3">
          {baslik}
        </h2>
        <p id="onay-aciklamasi" className="mt-2 text-lacivert-soluk">
          {aciklama}
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" className="dugme dugme-cizgili" onClick={vazgec} autoFocus>
            Vazgeç
          </button>
          <button type="button" className="dugme dugme-tehlike-dolu" onClick={onayla}>
            {onayEtiketi}
          </button>
        </div>
      </div>
    </dialog>
  )
}

/** ozel mektup silme onayi. mektup null ise pencere kapalidir. */
export function MektupSilmeOnayi({ mektup, onayla, vazgec }) {
  return (
    <OnayPenceresi
      acik={mektup !== null}
      baslik="Mektup silinsin mi?"
      aciklama={mektup ? `“${mektup.baslik}” ve teslimat kaydı kalıcı olarak silinecek. Bu işlem geri alınamaz.` : ''}
      onayEtiketi="Mektubu sil"
      onayla={onayla}
      vazgec={vazgec}
    />
  )
}

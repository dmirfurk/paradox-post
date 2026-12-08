import { useNavigate, useParams } from 'react-router'
import { taslagaCevir } from '../Interfaces/mektup.js'
import { useBildirim } from '../Context/bildirimBaglami.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { BulunamadiUyarisi, MektupBulunamadi } from '../Components/BulunamadiUyarisi.jsx'
import { MektupFormu } from '../Components/MektupFormu.jsx'
import { SayfaBasligi } from '../Components/SayfaBasligi.jsx'

/** CRUD guncelleme: yalnizca oyuncunun yazdigi mektuplar duzenlenebilir */
export function MektupDuzenle() {
  const { mektupKimligi } = useParams()
  const { mektuplar, ilerlemeyiGetir, mektupGuncelle, mektubuAcildiIsaretle } = useOyun()
  const bildir = useBildirim()
  const yonlendir = useNavigate()
  const mektup = mektuplar.find((oge) => oge.kimlik === mektupKimligi)

  if (!mektup) return <MektupBulunamadi />

  if (!mektup.ozelMi) {
    return (
      <BulunamadiUyarisi
        damga="Mühürlü"
        baslik="Sistem mektupları düzenlenemez"
        mesaj="Sistem mektupları İdare tarafından mühürlenmiştir. Yalnızca kendi yazdığın mektupları düzenleyebilirsin."
        baglantiAdresi={`/mektup/${mektup.kimlik}`}
        baglantiEtiketi="Mektuba dön"
      />
    )
  }

  const teslimEdildi = ilerlemeyiGetir(mektup.kimlik).durum === 'teslim'

  const gonderildiginde = (taslak) => {
    const teslimatSifirlanir = teslimEdildi && taslak.hedefEvren !== mektup.hedefEvren
    mektupGuncelle(mektup.kimlik, taslak)
    mektubuAcildiIsaretle(mektup.kimlik)
    bildir(
      teslimatSifirlanir ? 'Kaydedildi. Hedef evren değiştiği için teslimat sıfırlandı.' : 'Değişiklikler kaydedildi.',
      'basari',
    )
    yonlendir(`/mektup/${mektup.kimlik}`)
  }

  return (
    <>
      <SayfaBasligi baslik="Mektubu düzenle" aciklama={`“${mektup.baslik}” üzerinde değişiklik yapıyorsun.`} />
      <MektupFormu
        key={mektup.kimlik}
        ilkTaslak={taslagaCevir(mektup)}
        gonderEtiketi="Değişiklikleri kaydet"
        vazgecAdresi={`/mektup/${mektup.kimlik}`}
        gonder={gonderildiginde}
        uyari={teslimEdildi ? 'Bu mektup teslim edildi. Hedef evreni değiştirirsen teslimat sıfırlanır.' : undefined}
      />
    </>
  )
}

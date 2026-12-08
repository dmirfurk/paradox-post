import { useNavigate } from 'react-router'
import { bosTaslakOlustur } from '../Interfaces/mektup.js'
import { useBildirim } from '../Context/bildirimBaglami.js'
import { useOyun } from '../Context/oyunBaglami.js'
import { MektupFormu } from '../Components/MektupFormu.jsx'
import { SayfaBasligi } from '../Components/SayfaBasligi.jsx'

/** CRUD ekleme: yeni ozel mektup yazma */
export function YeniMektup() {
  const { mektupEkle, mektubuAcildiIsaretle } = useOyun()
  const bildir = useBildirim()
  const yonlendir = useNavigate()

  const gonderildiginde = (taslak) => {
    const mektup = mektupEkle(taslak)
    mektubuAcildiIsaretle(mektup.kimlik)
    bildir(`“${mektup.baslik}” posta kutuna eklendi.`, 'basari')
    yonlendir(`/mektup/${mektup.kimlik}`)
  }

  return (
    <>
      <SayfaBasligi
        baslik="Yeni mektup"
        aciklama="Kendi görevini yaz: ipuçlarını metne gizle ve mektubun hangi evrene gideceğini seç. Yazdığın mektuplar posta kutunda kişisel görev olarak durur."
      />
      <MektupFormu
        ilkTaslak={bosTaslakOlustur()}
        gonderEtiketi="Mektubu posta kutusuna ekle"
        vazgecAdresi="/posta-kutusu"
        gonder={gonderildiginde}
      />
    </>
  )
}

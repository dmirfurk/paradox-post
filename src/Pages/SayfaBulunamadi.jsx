import { BulunamadiUyarisi } from '../Components/BulunamadiUyarisi.jsx'

/** tanimsiz adresler icin 404 sayfasi */
export function SayfaBulunamadi() {
  return (
    <BulunamadiUyarisi
      damga="Adres bulunamadı"
      baslik="Bu adres hiçbir evrende yok"
      mesaj="Yanlış bir portaldan geçmiş olabilirsin. Komuta merkezinden yoluna devam et."
      baglantiAdresi="/"
      baglantiEtiketi="Komuta merkezine dön"
    />
  )
}

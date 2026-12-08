import { Link } from 'react-router'

/** kirmizi kaseli "bulunamadi" ekrani: 404 sayfasi, silinmis mektup ve muhurlu sistem mektubu icin */
export function BulunamadiUyarisi({ damga, baslik, mesaj, baglantiAdresi, baglantiEtiketi }) {
  return (
    <div className="mx-auto max-w-xl py-8 text-center sm:py-14">
      <span className="kase bg-kagit/60 text-base">{damga}</span>
      <h1 className="baslik-1 mt-8">{baslik}</h1>
      <p className="mt-3 text-lg text-lacivert-soluk">{mesaj}</p>
      <Link to={baglantiAdresi} className="dugme dugme-ana mt-8">
        {baglantiEtiketi}
      </Link>
    </div>
  )
}

/** adresteki kimlikle bir mektup yoksa (silinmis ya da hic olmamis) */
export function MektupBulunamadi() {
  return (
    <BulunamadiUyarisi
      damga="Adres bulunamadı"
      baslik="Bu mektup kayıtlı değil"
      mesaj="Bu mektup hiçbir zaman çizgisinde kayıtlı değil. Silinmiş olabilir."
      baglantiAdresi="/posta-kutusu"
      baglantiEtiketi="Posta kutusuna dön"
    />
  )
}

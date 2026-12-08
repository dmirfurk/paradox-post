import { BrowserRouter, Route, Routes } from 'react-router'
import { BildirimSaglayici } from './Context/BildirimSaglayici.jsx'
import { OyunSaglayici } from './Context/OyunSaglayici.jsx'
import { SaatSaglayici } from './Context/SaatSaglayici.jsx'
import { Cerceve } from './Components/Cerceve.jsx'
import { EvrenAtlasi } from './Pages/EvrenAtlasi.jsx'
import { Karsilama } from './Pages/Karsilama.jsx'
import { KomutaMerkezi } from './Pages/KomutaMerkezi.jsx'
import { MektupDuzenle } from './Pages/MektupDuzenle.jsx'
import { MektupSayfasi } from './Pages/MektupSayfasi.jsx'
import { PostaKutusu } from './Pages/PostaKutusu.jsx'
import { SayfaBulunamadi } from './Pages/SayfaBulunamadi.jsx'
import { YeniMektup } from './Pages/YeniMektup.jsx'

/**
 * veri saglayicilari ve sayfa adresleri (rotalar).
 * saat en dista durur cunku oyun verisi teslim ve kayit tarihlerini ondan alir.
 */
export default function Uygulama() {
  return (
    <SaatSaglayici>
      <OyunSaglayici>
        <BildirimSaglayici>
          <BrowserRouter>
            <Routes>
              <Route element={<Cerceve />}>
                <Route index element={<KomutaMerkezi />} />
                <Route path="posta-kutusu" element={<PostaKutusu />} />
                <Route path="mektup/yeni" element={<YeniMektup />} />
                <Route path="mektup/:mektupKimligi" element={<MektupSayfasi />} />
                <Route path="mektup/:mektupKimligi/duzenle" element={<MektupDuzenle />} />
                <Route path="evren-atlasi" element={<EvrenAtlasi />} />
                <Route path="atama-yazisi" element={<Karsilama yenidenOkuma />} />
                <Route path="*" element={<SayfaBulunamadi />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </BildirimSaglayici>
      </OyunSaglayici>
    </SaatSaglayici>
  )
}

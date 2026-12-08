# Paradox Post

> Her mektubun ulaşması gereken bir evren vardır.

Paradox Post, paralel evrenler arasında çalışan bir zaman postacısını canlandırdığın, hikâye tabanlı bir web oyunudur. Farklı zaman çizgilerinden gelen mektupları okur, içlerindeki ipuçlarını yorumlar ve her mektubu dört evrenden doğru olanına teslim etmeye çalışırsın.

- **Canlı sürüm:** https://paradoxpost.netlify.app
- **GitHub:** https://github.com/dmirfurk/paradox-post

## Özellikler

- [x] 25 sistem mektubu ve 4 evren (NEON CITY, VERDANT, ASHEN, SOMNIA)
- [x] İlk girişte karşılama ekranı: İdare'den gelen zarf açılır, oyunun kuralları bir atama yazısı olarak okunur
- [x] Komuta merkezi, posta kutusu, mektup sayfası ve evren atlası ekranları
- [x] Özel mektup yazma, düzenleme ve silme (CRUD), form doğrulama ve silme onayı
- [x] Teslimat: doğru evrenin pulunu seçip gönderme, doğru cevapta posta damgası, yanlış cevapta "Gönderene iade" kaşesi ve ipucu
- [x] İlk deneme bonusu, XP ve rütbe hesabı, vardiya defteri
- [x] Posta kutusunda arama (Türkçe harf duyarlı) ve durum/zorluk filtreleri
- [x] LocalStorage ile kalıcı ilerleme
- [x] İdare saati: üst şeritteki saat ve posta damgasındaki tarih bir saat servisinden (TimeAPI.io) alınır

## Nasıl oynanır?

1. Komuta merkezindeki ya da posta kutusundaki bir zarfa tıkla, zarf açılır ve mektup okunur.
2. Mektuptaki ipuçlarını **Evren atlası**ndaki evrenlerle karşılaştır.
3. Doğru evrenin pulunu seçip **Pulu yapıştır ve gönder**'e bas.

Doğru teslimat, mektubun zorluğuna göre 20, 35 ya da 50 XP kazandırır, ilk denemede bulursan +10 XP daha eklenir. Yanlış adrese giden mektup bir ipucuyla geri döner ve denenen pul kapanır. XP biriktikçe rütben yükselir. Rütbe eşikleri sabit değil, sistem mektuplarından alınabilecek en yüksek XP'nin (25 mektupla 1125 XP) yüzdesidir, yani mektup eklenip çıkarılınca eşikler kendiliğinden ölçeklenir.

## CRUD işlemleri

| İşlem | Uygulamadaki karşılığı | Nerede |
| --- | --- | --- |
| Ekle | Yeni özel mektup yazma | Posta kutusu → **Yeni mektup yaz** (`/mektup/yeni`) |
| Listele | Mektupları listeleme, arama, filtreleme ve mektup sayfası | Posta kutusu (`/posta-kutusu`), mektup sayfası (`/mektup/:id`) |
| Güncelle | Özel mektubu düzenleme, teslimatta mektup durumunun güncellenmesi | Zarfın altında veya mektup sayfasında **Düzenle** (`/mektup/:id/duzenle`) |
| Sil | Onay penceresinden sonra özel mektubu silme | Zarfın altında veya mektup sayfasında **Sil** |

Sistem mektupları düzenlenemez ve silinemez. Özel bir mektubun hedef evreni değiştirilirse eski teslimat kaydı sıfırlanır. Oyuncunun yazdığı mektuplar XP vermez.

## Tasarım

Arayüz, uçak postası (par avion) zarflarından yola çıkar:

- **Renkler:** uçak postası mavisi zemin, lacivert mürekkep, posta kırmızısı ve pirinç. Oyuncunun yazdığı mektuplar kraft kâğıttadır, her evrenin kendi pul rengi vardır.
- **Yazı tipleri:** başlıklarda geniş kesim [Archivo](https://fonts.google.com/specimen/Archivo), mektup metinlerinde daktilo görünümlü [Courier Prime](https://fonts.google.com/specimen/Courier+Prime).
- **Zarflar ve pullar:** sistem mektupları kırmızı-lacivert çizgili zarflarda, yazdığın mektuplar kraft zarflarda durur. Pullar CSS maskesiyle tırtıklı kenarlı, çizimleri ve posta damgası SVG'dir.
- **Hareket:** yalnızca oyuncunun eylemine cevap olarak oynar (zarfı açma, damga basma). Tek istisna, karşılama ekranında açılmayı bekleyen zarfın kıpırtısıdır. İşletim sisteminde "hareketi azalt" açıksa hareketler durur ve zarflar doğrudan açık gelir.
- **Yerleşim:** sayfa ekranın tamamına yayılır. Geniş ekranda posta kutusu beş sütuna çıkar, mektup sayfasında mektup ve pullar yan yana durur, form iki sütuna ayrılır. Mobilde menü amblemin altına iner.
- **Erişilebilirlik:** bütün işlemler klavyeyle yapılabilir, zarf açılınca odak mektubun başlığına geçer, form hataları alanlara bağlıdır ve ilk hatalı alana odaklanılır.

## Karşılama ekranı

İlk ziyarette komuta merkezinin yerine Zamanlararası Posta İdaresi'nden gelen mühürlü bir zarf gelir. Zarf ekranın ortasında açılmayı bekler, zarfa tıklamak ya da klavyeyle Enter/Boşluk'a basmak onu açar. Zarf açılınca oyunun kuralları bir atama yazısı olarak okunur, **Vardiyaya başla** ile oyun başlar. Bu ekran bir daha kendiliğinden açılmaz, alt bilgideki **Atama yazısını yeniden oku** bağlantısıyla (`/atama-yazisi`) tekrar okunabilir.

## Saat servisi (API)

Üst şeritteki **İdare saati** ve bütün tarihler [TimeAPI.io](https://timeapi.io)'dan alınır. Servis ücretsizdir, anahtar istemez ve tarayıcıdan doğrudan çağrılabilir.

- Uygulama açılınca `GET https://timeapi.io/api/time/current/zone?timeZone=UTC` isteği gönderilir (`src/Services/saatServisi.js`).
- Cevaptaki yıl, ay, gün, saat, dakika, saniye ve milisaniye alanlarından UTC zamanı hesaplanır. Sunucunun saati, isteğin gittiği ve cevabın geldiği anların ortasına denk sayılır, böylece cihaz saatiyle aradaki fark bulunur.
- Sonrasında her an bu farkla hesaplanır, servise tekrar gidilmez (`src/Context/SaatSaglayici.jsx`).
- Posta damgasındaki teslim tarihi, özel mektupların yazılma ve düzenlenme tarihleri ve atama yazısının tarihi bu saatten alınır.
- Tarih ve saatler cihazın ayarından bağımsız olarak Türkiye saatiyle (`Europe/Istanbul`) gösterilir.
- Servis 8 saniye içinde cevap vermezse ya da hata dönerse cihaz saati kullanılır. Servis 3, 10, 30 ve 60 saniye sonra yeniden denenir, cevap verirse saat kendiliğinden İdare saatine döner.

| Durum | Şeritte görünen | Tarihlerin kaynağı |
| --- | --- | --- |
| Servisin cevabı bekleniyor | İdare saati `--:--` | Cihaz saati |
| Servis cevap verdi | İdare saati `14:32` | TimeAPI.io |
| Servise ulaşılamadı | Cihaz saati `14:32` | Cihaz saati |

Saat mobilde yer darlığı yüzünden şeritte gösterilmez, ama tarihler yine bu saatten alınır.

## Teknolojiler

- [React 19](https://react.dev) ve [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [TimeAPI.io](https://timeapi.io) (saat servisi)
- LocalStorage (sunucu ya da veritabanı yok)
- Netlify (yayın)

## Kurulum ve çalıştırma

Gereksinim: [Node.js](https://nodejs.org) 20.19 veya üzeri.

```bash
git clone https://github.com/dmirfurk/paradox-post.git
cd paradox-post
npm install
npm run dev
```

Uygulama http://localhost:5173 adresinde açılır.

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Yayın için `dist/` klasörüne derler |
| `npm run preview` | Derlenmiş sürümü yerelde önizler |
| `npm run lint` | ESLint ile kodu denetler |

## Klasör yapısı

```
src/
├── Components/   # Cerceve, Zarf, ZarfArkasi, Pul, PostaDamgasi, MektupFormu, TeslimatAlani, IdareSaati...
├── Pages/        # Karsilama, KomutaMerkezi, PostaKutusu, MektupSayfasi, YeniMektup, MektupDuzenle, EvrenAtlasi, SayfaBulunamadi
├── Hooks/        # useZarfAsamasi (zarfın kapalı / açılıyor / açık hâlleri)
├── Interfaces/   # Veri modelleri (JSDoc tipleri), zorluk tablosu, form doğrulama
├── Data/         # Sistem mektupları ve evrenler (sabit içerik)
├── Services/     # mektupServisi (veri işlemleri), oyunServisi (XP ve rütbe kuralları), saatServisi (TimeAPI.io)
├── Context/      # SaatSaglayici (İdare saati), OyunSaglayici (oyun verisi), BildirimSaglayici (bildirimler)
├── Utils/        # depolama (güvenli LocalStorage), bicim (tarih, saat, Türkçe arama), nesne
├── stiller.css   # Renkler, yazı tipleri, hareketler ve ortak sınıflar
├── Uygulama.jsx  # Veri sağlayıcıları ve sayfa adresleri (rotalar)
└── giris.jsx     # Giriş noktası
```

Veri akışı tek yönlüdür: sayfalar ve bileşenler veriyi `useOyun()` ile bağlamdan okur, değişiklikleri bağlamın fonksiyonlarıyla (`mektupEkle`, `mektupTeslimEt`...) yapar. Bağlam, kuralları servislerden alır ve her değişikliği LocalStorage'a yazar.


## Veri saklama

Sistem mektupları kodda (`src/Data/mektuplar.js`) durur. LocalStorage'a yalnızca oyuncunun ilerlemesi ve kendi yazdığı mektuplar yazılır:

| Anahtar | İçerik |
| --- | --- |
| `paradox-post:ilerleme` | Her mektubun durumu, deneme sayısı, kazanılan XP ve teslim tarihi |
| `paradox-post:ozelMektuplar` | Oyuncunun yazdığı özel mektuplar |
| `paradox-post:karsilandi` | Atama yazısı okundu mu (karşılama ekranı bir daha açılmasın diye) |

Kayıtlar yalnızca o tarayıcıda tutulur. Tarayıcı verileri silinirse ilerleme de silinir, başka bir cihazda kayıtlar görünmez. Elle bozulmuş kayıtlar okunurken ayıklanır, tarayıcı kayda izin vermezse (gizli sekme, dolu depo) oyun yine çalışır.

## Ekran görüntüleri

### Karşılama ekranı (atama yazısı)

![Karşılama ekranı](screenshots/01-karsilama.png)

### Komuta merkezi

![Komuta merkezi](screenshots/02-komuta-merkezi.png)

### Posta kutusu

![Posta kutusu](screenshots/03-posta-kutusu.png)

### Teslim edilmiş mektup

![Teslim edilmiş mektup](screenshots/04-mektup-teslim.png)

### Yeni mektup formu

![Yeni mektup formu](screenshots/05-yeni-mektup.png)

### Evren atlası

![Evren atlası](screenshots/06-evren-atlasi.png)

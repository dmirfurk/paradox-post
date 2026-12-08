/** @type {import('../Interfaces/evren.js').Evren[]} */
export const EVRENLER = [
  {
    kimlik: 'E-001',
    ad: 'NEON CITY',
    kisaTanim: 'Teknolojik gelecek',
    aciklama:
      'Neon tabelalarla aydınlanan yoğun bir şehir. Yapay zekâ, makineler, dijital ekranlar ve gelişmiş ulaşım sistemleri günlük hayatın parçasıdır.',
    ipuclari: ['Neon ışıklar', 'Ekranlar', 'Makineler', 'Veri', 'Robotlar', 'Yüksek teknoloji'],
    tema: { metin: 'text-elektrik', dolgu: 'bg-elektrik' },
  },
  {
    kimlik: 'E-002',
    ad: 'VERDANT',
    kisaTanim: 'Doğanın geri aldığı dünya',
    aciklama:
      'Eski şehirlerin bitkiler ve kökler altında kaldığı, ormanların yayıldığı yeşil bir evren. İnsan yapıları doğayla iç içe geçmiştir.',
    ipuclari: ['Kökler', 'Sarmaşıklar', 'Orman', 'Tohumlar', 'Yeşil örtü', 'Canlı ekosistem'],
    tema: { metin: 'text-yosun', dolgu: 'bg-yosun' },
  },
  {
    kimlik: 'E-003',
    ad: 'ASHEN',
    kisaTanim: 'Çöküş sonrası dünya',
    aciklama:
      'Büyük bir felaketin ardından kül ve tozla kaplanmış bir dünya. Hayatta kalan topluluklar güvenli bölgeler ve ışık işaretleri çevresinde yaşar.',
    ipuclari: ['Kül', 'Yıkım', 'Terk edilmiş yapılar', 'Kırmızı gökyüzü', 'Sığınak', 'Işık kulesi'],
    tema: { metin: 'text-kul', dolgu: 'bg-kul' },
  },
  {
    kimlik: 'E-004',
    ad: 'SOMNIA',
    kisaTanim: 'Rüyalar ve anılar evreni',
    aciklama:
      'Zamanın ve mekânın kesin olmadığı, yüzen adalar ve değişen gökyüzleriyle dolu gerçeküstü bir dünya. Anılar fiziksel mekânlar gibi görünür.',
    ipuclari: ['Rüya', 'Uyku', 'Anı', 'Yüzen adalar', 'Değişen gökyüzü', 'Gerçeküstü mekân'],
    tema: { metin: 'text-mor', dolgu: 'bg-mor' },
  },
]

export const EVREN_KIMLIKLERI = EVRENLER.map((evren) => evren.kimlik)

/** kimligi verilen evreni bulur, yoksa null doner */
export function evrenGetir(kimlik) {
  return EVRENLER.find((evren) => evren.kimlik === kimlik) ?? null
}

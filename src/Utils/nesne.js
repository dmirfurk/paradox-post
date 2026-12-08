/** nesnenin bir anahtari cikarilmis kopyasini dondurur (state'i degistirmeden silmek icin) */
export function anahtariCikar(nesne, anahtar) {
  const yeni = { ...nesne }
  delete yeni[anahtar]
  return yeni
}

import { createContext, useContext } from 'react'

/** idare saatinin paylasildigi baglam */
export const SaatBaglami = createContext(null)

/**
 * idare saatini dondurur. simdi(): duzeltilmis su an, kaynak: saatin nereden geldigi
 * @returns {{ simdi: () => Date, kaynak: 'yukleniyor' | 'sunucu' | 'cihaz' }}
 */
export function useSaat() {
  const saat = useContext(SaatBaglami)
  if (!saat) throw new Error('useSaat yalnızca <SaatSaglayici> içinde kullanılabilir.')
  return saat
}

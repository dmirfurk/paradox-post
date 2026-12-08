import { createContext, useContext } from 'react'

/** oyun durumunun (mektuplar, ilerleme, XP) paylasildigi baglam */
export const OyunBaglami = createContext(null)

export function useOyun() {
  const baglam = useContext(OyunBaglami)
  if (!baglam) throw new Error('useOyun yalnızca <OyunSaglayici> içinde kullanılabilir.')
  return baglam
}

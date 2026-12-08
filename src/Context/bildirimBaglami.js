import { createContext, useContext } from 'react'

/** kisa bildirimlerin (eklendi, kaydedildi, silindi) gosterildigi baglam */
export const BildirimBaglami = createContext(null)

/**
 * bildirim gostermek icin fonksiyon dondurur: bildir('Mesaj', 'basari' | 'tehlike' | 'bilgi')
 * @returns {(mesaj: string, ton?: 'basari' | 'tehlike' | 'bilgi') => void}
 */
export function useBildirim() {
  const bildir = useContext(BildirimBaglami)
  if (!bildir) throw new Error('useBildirim yalnızca <BildirimSaglayici> içinde kullanılabilir.')
  return bildir
}

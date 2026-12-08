import type { IAbonelik } from '../Interfaces/Abonelik'

const ANAHTAR = 'abonelikler'

// localStorage'dan oku, yoksa boş liste dön
export function aboneleriOku(): IAbonelik[] {
  try {
    const veri = localStorage.getItem(ANAHTAR)
    return veri ? JSON.parse(veri) : []
  } catch (hata) {
    console.error('okuma hatası', hata)
    return []
  }
}

export function aboneleriKaydet(liste: IAbonelik[]) {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste))
}

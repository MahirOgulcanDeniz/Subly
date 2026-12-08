import { useEffect, useState } from 'react'
import type { IAbonelik, IAboneForm } from '../Interfaces/Abonelik'
import { aboneleriOku, aboneleriKaydet } from '../utils/storage'

export function useAbonelikler() {
  const [abonelikler, setAbonelikler] = useState<IAbonelik[]>(aboneleriOku)

  // liste her değiştiğinde kaydet
  useEffect(() => {
    aboneleriKaydet(abonelikler)
  }, [abonelikler])

  const ekle = (form: IAboneForm) => {
    const yeni: IAbonelik = { id: Date.now(), ...form }
    setAbonelikler([...abonelikler, yeni])
  }

  const guncelle = (id: number, form: IAboneForm) => {
    setAbonelikler(abonelikler.map((a) => (a.id === id ? { id, ...form } : a)))
  }

  const sil = (id: number) => {
    setAbonelikler(abonelikler.filter((a) => a.id !== id))
  }

  return { abonelikler, ekle, guncelle, sil }
}

export interface IAbonelik {
  id: number
  ad: string
  ucret: number
  kategori: string
  periyot: 'aylık' | 'yıllık'
  odemeTarihi: string
}

// formda id yok, onu kaydederken biz veriyoruz
export interface IAboneForm {
  ad: string
  ucret: number
  kategori: string
  periyot: 'aylık' | 'yıllık'
  odemeTarihi: string
}

import moment from 'moment'

// bugünden kaç gün sonra, geçtiyse eksi çıkıyor
export function kalanGunHesapla(tarih: string): number {
  return moment(tarih).diff(moment().startOf('day'), 'days')
}

export function tarihYaz(tarih: string): string {
  return moment(tarih).format('DD.MM.YYYY')
}

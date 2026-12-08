import type { IAbonelik } from '../Interfaces/Abonelik'
import { kalanGunHesapla, tarihYaz } from '../utils/tarih'

interface Props {
  abonelikler: IAbonelik[]
  onDuzenle: (abonelik: IAbonelik) => void
  onSil: (id: number) => void
}

// kalan güne göre yazı ve renk
const durumBul = (kalan: number) => {
  if (kalan < 0) return { yazi: 'Tarihi geçti', renk: 'bg-red-100 text-red-700' }
  if (kalan === 0) return { yazi: 'Bugün', renk: 'bg-yellow-100 text-yellow-800' }
  if (kalan <= 7) return { yazi: `${kalan} gün kaldı`, renk: 'bg-yellow-100 text-yellow-800' }
  return { yazi: `${kalan} gün kaldı`, renk: 'bg-green-100 text-green-700' }
}

export const AbonelikTablo = ({ abonelikler, onDuzenle, onSil }: Props) => {
  const silmeyiSor = (abonelik: IAbonelik) => {
    if (confirm(`${abonelik.ad} silinsin mi?`)) {
      onSil(abonelik.id)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Aboneliklerim</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100">
            <th className="px-3 py-2">Ad</th>
            <th className="px-3 py-2">Kategori</th>
            <th className="px-3 py-2">Ücret</th>
            <th className="px-3 py-2">Ödeme tarihi</th>
            <th className="px-3 py-2">Durum</th>
            <th className="px-3 py-2">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {abonelikler.length === 0 && (
            <tr>
              <td colSpan={6} className="px-3 py-6 text-center text-slate-500">
                Henüz abonelik yok, yukarıdaki formdan ekleyebilirsin.
              </td>
            </tr>
          )}
          {abonelikler.map((a) => {
            const durum = durumBul(kalanGunHesapla(a.odemeTarihi))
            return (
              <tr key={a.id} className="border-t border-slate-200">
                <td className="px-3 py-2 font-medium">{a.ad}</td>
                <td className="px-3 py-2">{a.kategori}</td>
                <td className="px-3 py-2">{a.ucret.toFixed(2)} ₺ / {a.periyot === 'aylık' ? 'ay' : 'yıl'}</td>
                <td className="px-3 py-2">{tarihYaz(a.odemeTarihi)}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-1 rounded text-sm ${durum.renk}`}>{durum.yazi}</span>
                </td>
                <td className="px-3 py-2">
                  <button onClick={() => onDuzenle(a)} className="text-teal-700 hover:underline mr-3">
                    Düzenle
                  </button>
                  <button onClick={() => silmeyiSor(a)} className="text-red-600 hover:underline">
                    Sil
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { IAbonelik, IAboneForm } from '../Interfaces/Abonelik'

interface Props {
  duzenlenen: IAbonelik | null
  onKaydet: (form: IAboneForm) => void
  onIptal: () => void
}

const kategoriler = ['Eğlence', 'Müzik', 'Yazılım', 'Eğitim', 'Diğer']

const bosForm: IAboneForm = {
  ad: '',
  ucret: 0,
  kategori: 'Eğlence',
  periyot: 'aylık',
  odemeTarihi: '',
}

const inputStili = 'w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:border-teal-600'

export const AbonelikForm = ({ duzenlenen, onKaydet, onIptal }: Props) => {
  // düzenleme varsa form o kayıtla başlıyor
  const [form, setForm] = useState<IAboneForm>(duzenlenen ?? bosForm)

  const degistir = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: name === 'ucret' ? Number(value) : value })
  }

  const gonder = (e: FormEvent) => {
    e.preventDefault()
    if (!form.ad.trim() || !form.odemeTarihi) {
      alert('Ad ve ödeme tarihi boş olamaz')
      return
    }
    onKaydet(form)
    // yeni eklemeyse formu temizle
    if (!duzenlenen) setForm(bosForm)
  }

  return (
    <form onSubmit={gonder} className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4">
        {duzenlenen ? 'Aboneliği düzenle' : 'Yeni abonelik ekle'}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ad" className="block text-sm mb-1">Abonelik adı</label>
          <input id="ad" name="ad" type="text" value={form.ad} onChange={degistir}
            placeholder="Örn: Netflix" className={inputStili} />
        </div>

        <div>
          <label htmlFor="ucret" className="block text-sm mb-1">Ücret (₺)</label>
          <input id="ucret" name="ucret" type="number" min="0" step="0.01" value={form.ucret}
            onChange={degistir} className={inputStili} />
        </div>

        <div>
          <label htmlFor="kategori" className="block text-sm mb-1">Kategori</label>
          <select id="kategori" name="kategori" value={form.kategori} onChange={degistir} className={inputStili}>
            {kategoriler.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="odemeTarihi" className="block text-sm mb-1">Sonraki ödeme tarihi</label>
          <input id="odemeTarihi" name="odemeTarihi" type="date" value={form.odemeTarihi}
            onChange={degistir} className={inputStili} />
        </div>
      </div>

      <div className="mt-4">
        <span className="text-sm mr-4">Ödeme periyodu:</span>
        {['aylık', 'yıllık'].map((p) => (
          <label key={p} className="mr-4">
            <input type="radio" name="periyot" value={p} checked={form.periyot === p}
              onChange={degistir} className="mr-1" />
            {p}
          </label>
        ))}
      </div>

      <div className="mt-6">
        <button type="submit" className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded">
          {duzenlenen ? 'Güncelle' : 'Ekle'}
        </button>
        {duzenlenen && (
          <button type="button" onClick={onIptal} className="ml-2 border border-slate-300 px-4 py-2 rounded">
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}

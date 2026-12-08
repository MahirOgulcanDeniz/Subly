import { useState } from 'react'
import { useAbonelikler } from '../hooks/useAbonelikler'
import { AbonelikForm } from '../Components/AbonelikForm'
import { AbonelikTablo } from '../Components/AbonelikTablo'
import { kalanGunHesapla } from '../utils/tarih'
import type { IAbonelik, IAboneForm } from '../Interfaces/Abonelik'

export const Home = () => {
  const { abonelikler, ekle, guncelle, sil } = useAbonelikler()
  const [duzenlenen, setDuzenlenen] = useState<IAbonelik | null>(null)

  // yıllık olanları 12'ye bölüp aylığa çeviriyorum
  const aylikToplam = abonelikler.reduce(
    (toplam, a) => toplam + (a.periyot === 'aylık' ? a.ucret : a.ucret / 12),
    0,
  )

  // 7 gün içinde ödemesi gelenler
  const yaklasanlar = abonelikler.filter((a) => {
    const kalan = kalanGunHesapla(a.odemeTarihi)
    return kalan >= 0 && kalan <= 7
  })

  const kaydet = (form: IAboneForm) => {
    if (duzenlenen) {
      guncelle(duzenlenen.id, form)
      setDuzenlenen(null)
    } else {
      ekle(form)
    }
  }

  const duzenlemeyeBasla = (abonelik: IAbonelik) => {
    setDuzenlenen(abonelik)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <header className="bg-teal-700 text-white py-8 text-center">
        <h1 className="text-3xl font-bold">Subly</h1>
        <p className="mt-1 text-teal-100">Aboneliklerini ve ödeme tarihlerini tek yerden takip et</p>
      </header>

      <main className="max-w-4xl mx-auto p-4 mt-4">
        <div className="grid gap-4 sm:grid-cols-3 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-teal-700">{aylikToplam.toFixed(2)} ₺</div>
            <div className="text-sm text-slate-500">Aylık toplam</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-teal-700">{abonelikler.length}</div>
            <div className="text-sm text-slate-500">Abonelik sayısı</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-teal-700">{yaklasanlar.length}</div>
            <div className="text-sm text-slate-500">7 gün içinde ödenecek</div>
          </div>
        </div>

        {/* key değişince form sıfırdan açılıyor */}
        <AbonelikForm
          key={duzenlenen ? duzenlenen.id : 'yeni'}
          duzenlenen={duzenlenen}
          onKaydet={kaydet}
          onIptal={() => setDuzenlenen(null)}
        />

        <AbonelikTablo abonelikler={abonelikler} onDuzenle={duzenlemeyeBasla} onSil={sil} />

        <p className="text-center text-sm text-slate-500 mt-8">
          Veriler bu tarayıcıda localStorage'da saklanır.
        </p>
      </main>
    </div>
  )
}

# Subly

React, TypeScript ve Tailwind CSS ile yaptığım küçük bir abonelik takip uygulaması. Netflix, Spotify gibi aboneliklerin ücretini ve ödeme tarihini kaydediyorum. Veriler tarayıcıda localStorage'da duruyor, backend yok.

Canlı link: https://subly-m.netlify.app/

## Ekran görüntüsü
![Subly ekran görüntüsü](docs/ekran-goruntusu.jpg)

## Neler yapabiliyor
- Abonelik ekleme (form)
- Aboneliklerin tabloda listelenmesi
- Düzenleme ve silme
- Aylık toplam tutar ve 7 gün içinde ödenecekleri gösterme

## Kurulum
```
npm install
npm run dev
```
Tarayıcıda http://localhost:5173 adresini aç.

## Klasörler
- `src/Components`: form ve tablo
- `src/Pages`: ana sayfa
- `src/Interfaces`: TypeScript tipleri
- `src/hooks`: ekle, güncelle, sil işlemleri
- `src/utils`: localStorage ve tarih fonksiyonları

## Kullanılanlar
React, Vite, TypeScript, Tailwind CSS, Moment.js

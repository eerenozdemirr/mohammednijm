# Mohammed Nijm - Kişisel Web Sitesi

Bu proje, sosyoloji öğrencisi Mohammed Nijm için tasarlanmış modern bir kişisel web sitesidir.

## Özellikler

- **Modern Tasarım**: Next.js 14 ve Tailwind CSS ile oluşturulmuş
- **Responsive**: Tüm cihazlarda mükemmel görünüm
- **Özel Font**: Cardo fontu kullanılarak profesyonel görünüm
- **Açık/Kırık Renk Paleti**: Göz yormayan, modern renkler
- **Türkçe İçerik**: Tamamen Türkçe arayüz

## Teknolojiler

- **Next.js 14**: React framework
- **TypeScript**: Tip güvenliği
- **Tailwind CSS**: Modern CSS framework
- **Cardo Font**: Özel tipografi

## Kurulum

1. Projeyi klonlayın:
```bash
git clone [repository-url]
cd mohammed-nijm-new
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Proje Yapısı

```
src/
├── app/
│   ├── globals.css      # Global stiller ve font tanımlamaları
│   ├── layout.tsx       # Ana layout bileşeni
│   └── page.tsx         # Ana sayfa
├── components/
│   └── Navbar.tsx       # Navigasyon bileşeni
public/
├── fonts/
│   └── Cardo99s.ttf     # Özel font dosyası
└── images/
    └── mohammed.jpeg     # Profil görseli
```

## Sayfa Bölümleri

1. **Ana Sayfa**: Bio ve profil görseli
2. **Hakkımda**: Detaylı bilgiler
3. **Araştırmalar**: Akademik çalışmalar
4. **CV**: Özgeçmiş
5. **İletişim**: İletişim bilgileri

## Renk Paleti

- **Ana Arka Plan**: #f8f9fa (Açık gri)
- **Birincil**: #e8f4f8 (Açık mavi)
- **İkincil**: #d1ecf1 (Orta mavi)
- **Vurgu**: #b8d4da (Koyu mavi)
- **Metin**: #2c3e50 (Koyu gri)

## Geliştirme

Projeyi geliştirmek için:

```bash
npm run build    # Production build
npm run start    # Production sunucusu
npm run lint     # Kod analizi
```

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır. 
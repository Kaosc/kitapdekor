# KitapDekor

E-Ticaret Uygulamaları dersi için hazırlanmış kurgusal kitap aksesuarı mağazası.

- Site: https://kaosc.github.io/kitapdekor/
- Ödev dosyası: [odev/isletme-taslak.xlsx](odev/isletme-taslak.xlsx)

React, TypeScript, Vite, Tailwind CSS ve Motion ile yazıldı.

```
npm install
npm run dev
```

Ürün, fiyat ve stok bilgileri `src/data/urunler.ts`, işletme bilgileri `src/data/isletme.ts` dosyasındadır.

Ürün fotoğrafları `gorseller/` klasöründe, her varyantın SKU adıyla PNG olarak durur (Gemini ile üretildi). Bir fotoğrafı değiştirmek için aynı adla yeni PNG koymak yeterlidir; site derlenirken hafif WebP kopyaları kendiliğinden hazırlanır.

`main` dalına gönderilen her değişiklik GitHub Pages'te yayınlanır.

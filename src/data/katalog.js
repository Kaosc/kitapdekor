import { URUNLER } from "./urunler";

export const KATEGORILER = [
  { id: "kilif", ad: "Kitap kılıfları", metin: "Kumaş veya deri, iki boy", ornek: "KD-KLF-02-STD-BRD" },
  { id: "ayrac", ad: "Ayraçlar", metin: "Püsküllü metal veya mıknatıslı", ornek: "KD-AYR-01-GLD-TUY" },
  { id: "isik", ad: "Okuma ışıkları", metin: "Kitaba mandallanır, pille çalışır", ornek: "KD-ISK-01-SYH-SRI" },
];

// Ana sayfada öne çıkanlar: kartta gösterilecek varyantın SKU'su
export const ONE_CIKANLAR = ["KD-KLF-01-STD-CCK", "KD-KLF-02-STD-KHV", "KD-AYR-02-STD-KED", "KD-ISK-02-SYH-3MD"];

const dizin = new Map(URUNLER.flatMap((urun) => urun.varyantlar.map((varyant) => [varyant.sku, { urun, varyant }])));

export const varyantBul = (sku) => dizin.get(sku);

export const enUygun = (urun) => urun.varyantlar.reduce((a, b) => (b.indirimli < a.indirimli ? b : a));

export const fiyatYaz = (tl) =>
  tl.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " TL";

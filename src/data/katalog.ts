import type { KategoriId, Urun, UrunVaryanti } from "../types";
import { URUNLER } from "./urunler";

export const KATEGORILER: { id: KategoriId; ad: string; metin: string; ornek: string }[] = [
  { id: "kilif", ad: "Kitap kılıfları", metin: "Kumaş veya deri, iki boy", ornek: "KD-KLF-02-STD-BRD" },
  { id: "ayrac", ad: "Ayraçlar", metin: "Püsküllü metal veya mıknatıslı", ornek: "KD-AYR-01-GLD-TUY" },
  { id: "isik", ad: "Okuma ışıkları", metin: "Kitaba mandallanır, pille çalışır", ornek: "KD-ISK-01-SYH-SRI" },
];

// Ana sayfada öne çıkanlar: kartta gösterilecek varyantın SKU'su
export const ONE_CIKANLAR = ["KD-KLF-01-STD-CCK", "KD-KLF-02-STD-KHV", "KD-AYR-02-STD-KED", "KD-ISK-02-SYH-3MD"];

const dizin = new Map<string, UrunVaryanti>(
  URUNLER.flatMap((urun) => urun.varyantlar.map((varyant) => [varyant.sku, { urun, varyant }] as const)),
);

export const varyantBul = (sku: string) => dizin.get(sku);

// Kodda sabit yazılı veya önceden doğrulanmış SKU'lar için
export function varyantAl(sku: string): UrunVaryanti {
  const bulunan = dizin.get(sku);
  if (!bulunan) throw new Error(`Bilinmeyen SKU: ${sku}`);
  return bulunan;
}

export const enUygun = (urun: Urun) => urun.varyantlar.reduce((a, b) => (b.indirimli < a.indirimli ? b : a));

export const fiyatYaz = (tl: number) =>
  tl.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " TL";

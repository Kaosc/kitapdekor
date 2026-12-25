export type KategoriId = "kilif" | "ayrac" | "isik";
export type Gorunum = "on" | "kullanim" | "olcu";

export interface Varyant {
  sku: string;
  secim: string[];
  fiyat: number;
  indirimli: number;
  stok: number;
}

export interface Urun {
  sku: string;
  ad: string;
  kategori: KategoriId;
  secenekler: string[];
  bilgi: Record<string, string>;
  aciklama: string;
  varyantlar: Varyant[];
}

export interface UrunVaryanti {
  urun: Urun;
  varyant: Varyant;
}

export interface SepetKalemi {
  sku: string;
  adet: number;
}

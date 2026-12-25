import { useEffect, useState } from "react";
import UrunIzgarasi from "../components/UrunIzgarasi";
import { enUygun, KATEGORILER } from "../data/katalog";
import { URUNLER } from "../data/urunler";
import type { KategoriId, Urun } from "../types";

interface Props {
  kategoriId?: KategoriId;
  arama: string;
  setArama: (arama: string) => void;
}

type Siralama = "onerilen" | "artan" | "azalan";

const SIRALAMALAR: Record<Siralama, { ad: string; kiyas?: (a: Urun, b: Urun) => number }> = {
  onerilen: { ad: "Önerilen" },
  artan: { ad: "Fiyat: düşükten yükseğe", kiyas: (a, b) => enUygun(a).indirimli - enUygun(b).indirimli },
  azalan: { ad: "Fiyat: yüksekten düşüğe", kiyas: (a, b) => enUygun(b).indirimli - enUygun(a).indirimli },
};

const kucult = (metin: string) => metin.toLocaleLowerCase("tr-TR");

export default function Urunler({ kategoriId, arama, setArama }: Props) {
  const [siralama, setSiralama] = useState<Siralama>("onerilen");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [kategoriId]);
  const kategori = KATEGORILER.find((k) => k.id === kategoriId);
  const kelimeler = kucult(arama).split(/\s+/).filter(Boolean);

  let liste = URUNLER.filter((u) => {
    if (kategori && u.kategori !== kategori.id) return false;
    const metin = kucult([u.ad, u.sku, KATEGORILER.find((k) => k.id === u.kategori)!.ad, ...u.varyantlar.flatMap((v) => [v.sku, ...v.secim])].join(" "));
    return kelimeler.every((k) => metin.includes(k));
  });
  const { kiyas } = SIRALAMALAR[siralama];
  if (kiyas) liste = liste.toSorted(kiyas);

  return (
    <div className="kap mt-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="baslik">{kategori?.ad ?? "Tüm ürünler"}</h1>
          <p className="mt-1 text-soluk" aria-live="polite">
            {arama.trim() ? `“${arama.trim()}” için ${liste.length} ürün` : `${liste.length} ürün`}
          </p>
        </div>
        <label className="flex items-center gap-3">
          Sırala
          <select
            value={siralama}
            onChange={(e) => setSiralama(e.target.value as Siralama)}
            className="h-11 rounded-sm border border-kestane bg-raf px-3"
          >
            {Object.entries(SIRALAMALAR).map(([id, s]) => (
              <option key={id} value={id}>
                {s.ad}
              </option>
            ))}
          </select>
        </label>
      </div>
      {liste.length ? (
        <UrunIzgarasi kartlar={liste.map((urun) => ({ urun, varyant: enUygun(urun) }))} className="gap-y-14 lg:grid-cols-3" />
      ) : (
        <div>
          <p className="text-lg">Aramana uyan ürün yok. Daha kısa bir kelime dene veya aramayı temizle.</p>
          <button onClick={() => setArama("")} className="dugme mt-4">
            Aramayı temizle
          </button>
        </div>
      )}
    </div>
  );
}

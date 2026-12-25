import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { KARGO } from "../data/urunler";
import { varyantBul } from "../data/katalog";

const ANAHTAR = "kitapdekor-sepet";
const SepetContext = createContext(null);

function kayitliSepet() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR)) ?? [];
    return kayit
      .filter((k) => varyantBul(k.sku) && Number.isInteger(k.adet) && k.adet > 0)
      .map((k) => ({ sku: k.sku, adet: Math.min(k.adet, varyantBul(k.sku).varyant.stok) }));
  } catch {
    return [];
  }
}

export function SepetProvider({ children }) {
  const [kalemler, setKalemler] = useState(kayitliSepet);
  const [acik, setAcik] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(kalemler));
    } catch {
      // Depolama kapalıysa sepet yalnızca bu oturumda tutulur.
    }
  }, [kalemler]);

  const deger = useMemo(() => {
    const satirlar = kalemler.map((k) => {
      const { urun, varyant } = varyantBul(k.sku);
      return { ...k, urun, varyant, tutar: varyant.indirimli * k.adet };
    });
    const toplam = (f) => Math.round(satirlar.reduce((t, s) => t + f(s), 0) * 100) / 100;
    const araToplam = toplam((s) => s.varyant.fiyat * s.adet);
    const urunToplami = toplam((s) => s.tutar);
    const kargo = !satirlar.length || urunToplami >= KARGO.ucretsizAltLimit ? 0 : KARGO.ucret;

    // Adet stokla sınırlıdır; 0 olursa satır silinir.
    const adetAyarla = (sku, adet) =>
      setKalemler((eski) =>
        eski
          .map((k) => (k.sku === sku ? { ...k, adet: Math.min(adet, varyantBul(sku).varyant.stok) } : k))
          .filter((k) => k.adet > 0),
      );

    return {
      satirlar,
      adet: kalemler.reduce((t, k) => t + k.adet, 0),
      araToplam,
      indirim: Math.round((araToplam - urunToplami) * 100) / 100,
      urunToplami,
      kargo,
      odenecek: Math.round((urunToplami + kargo) * 100) / 100,
      sepettekiAdet: (sku) => kalemler.find((k) => k.sku === sku)?.adet ?? 0,
      ekle(sku, adet) {
        const { stok } = varyantBul(sku).varyant;
        setKalemler((eski) =>
          eski.some((k) => k.sku === sku)
            ? eski.map((k) => (k.sku === sku ? { ...k, adet: Math.min(k.adet + adet, stok) } : k))
            : [...eski, { sku, adet: Math.min(adet, stok) }],
        );
        setAcik(true);
      },
      adetAyarla,
      bosalt: () => setKalemler([]),
      acik,
      setAcik,
    };
  }, [kalemler, acik]);

  return <SepetContext value={deger}>{children}</SepetContext>;
}

export const useSepet = () => useContext(SepetContext);

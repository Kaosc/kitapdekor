import { motion } from "motion/react";
import { useState } from "react";
import { BosSepet, SepetOzeti, SepetSatirlari } from "../components/SepetIcerik";
import { fiyatYaz } from "../data/katalog";
import { useSepet } from "../lib/sepet";

export default function Sepet() {
  const { adet, odenecek, bosalt } = useSepet();
  const [siparis, setSiparis] = useState<{ no: string; adet: number; tutar: number } | null>(null);

  if (siparis)
    return (
      <motion.div className="kap mt-10 max-w-2xl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="baslik">Siparişin alındı</h1>
        <p className="mt-4 text-lg">
          Sipariş numaran {siparis.no}. {siparis.adet} ürün için toplam {fiyatYaz(siparis.tutar)}.
        </p>
        <a href="#urunler" className="dugme mt-6">
          Alışverişe devam et
        </a>
      </motion.div>
    );

  const tamamla = () => {
    setSiparis({ no: `KD-${String(Date.now()).slice(-6)}`, adet, tutar: odenecek });
    bosalt();
    window.scrollTo(0, 0);
  };

  return (
    <div className="kap mt-10">
      <h1 className="baslik">Sepetin</h1>
      {adet === 0 ? (
        <BosSepet />
      ) : (
        <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <SepetSatirlari />
          <div className="self-start rounded-sm bg-raf p-6">
            <h2 className="mb-4 font-gotik text-2xl font-semibold">Sipariş özeti</h2>
            <SepetOzeti />
            <button onClick={tamamla} className="dugme mt-5 w-full">
              Siparişi tamamla
            </button>
            <p className="mt-3 text-sm text-soluk">
              Siparişi tamamlayınca{" "}
              <a href="#kullanim-sartlari" className="underline underline-offset-4 hover:text-saman">
                Kullanım Şartları
              </a>{" "}
              ve{" "}
              <a href="#iade-politikasi" className="underline underline-offset-4 hover:text-saman">
                İade Politikası
              </a>{" "}
              geçerli olur.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

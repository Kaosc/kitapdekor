import { AnimatePresence, motion } from "motion/react";
import Adet from "./Adet";
import Gorsel from "./Gorsel";
import { useSepet } from "../lib/sepet";
import { KARGO } from "../data/urunler";
import { fiyatYaz } from "../data/katalog";

export function SepetSatirlari() {
  const { satirlar, adetAyarla } = useSepet();
  return (
    <ul className="divide-y divide-deri">
      <AnimatePresence initial={false}>
        {satirlar.map(({ sku, adet, urun, varyant, tutar }) => (
          <motion.li
            key={sku}
            className="overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex gap-4 py-5">
              <Gorsel varyant={varyant} sizes="6rem" className="size-24 shrink-0 rounded-sm" />
              <div className="min-w-0 flex-1">
                <a href={`#${sku}`} className="font-gotik text-xl font-semibold leading-tight hover:text-saman">
                  {urun.ad}
                </a>
                <p>{varyant.secim.join(", ")}</p>
                <p className="text-sm text-soluk">SKU: {sku}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Adet deger={adet} enCok={varyant.stok} degistir={(a) => adetAyarla(sku, a)} etiket={`${urun.ad} adedi`} />
                  <button onClick={() => adetAyarla(sku, 0)} className="py-2 underline underline-offset-4 hover:text-saman">
                    Sil
                  </button>
                  <p className="ml-auto text-lg font-bold text-saman">{fiyatYaz(tutar)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function SepetOzeti() {
  const { araToplam, indirim, urunToplami, kargo, odenecek } = useSepet();
  const kalan = KARGO.ucretsizAltLimit - urunToplami;
  return (
    <dl className="grid grid-cols-[1fr_auto] gap-y-1.5">
      <dt>Ürünler</dt>
      <dd className="text-right">{fiyatYaz(araToplam)}</dd>
      <dt>İndirim (%20)</dt>
      <dd className="text-right">−{fiyatYaz(indirim)}</dd>
      <dt>Kargo</dt>
      <dd className="text-right">{kargo ? fiyatYaz(kargo) : "Ücretsiz"}</dd>
      {kargo > 0 && <dd className="col-span-2 text-soluk">{fiyatYaz(kalan)} daha eklersen kargo ücretsiz.</dd>}
      <dt className="mt-2 border-t border-kestane pt-3 text-lg font-bold">Ödenecek toplam</dt>
      <dd className="mt-2 border-t border-kestane pt-3 text-right text-xl font-bold text-saman">{fiyatYaz(odenecek)}</dd>
      <dd className="col-span-2 text-sm text-soluk">Fiyatlara KDV dahildir.</dd>
    </dl>
  );
}

export function BosSepet() {
  return (
    <motion.div className="py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <p className="text-lg">Sepetinde ürün yok.</p>
      <a href="#urunler" className="dugme mt-4">
        Ürünlere göz at
      </a>
    </motion.div>
  );
}

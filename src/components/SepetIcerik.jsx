import Adet from "./Adet";
import Cizim from "./Cizim";
import { useSepet } from "../lib/sepet";
import { KARGO } from "../data/urunler";
import { fiyatYaz } from "../data/katalog";

export function SepetSatirlari() {
  const { satirlar, adetAyarla } = useSepet();
  return (
    <ul className="divide-y divide-deri">
      {satirlar.map(({ sku, adet, urun, varyant, tutar }) => (
        <li key={sku} className="flex gap-4 py-5">
          <Cizim urun={urun} varyant={varyant} className="size-24 shrink-0 overflow-hidden rounded-sm" />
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
        </li>
      ))}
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
    <div className="py-10">
      <p className="text-lg">Sepetinde ürün yok.</p>
      <a href="#urunler" className="dugme mt-4">
        Ürünlere göz at
      </a>
    </div>
  );
}

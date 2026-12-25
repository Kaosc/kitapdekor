import { useState } from "react";
import Adet from "../components/Adet";
import Cizim from "../components/Cizim";
import Fiyat from "../components/Fiyat";
import UrunKarti from "../components/UrunKarti";
import { KATEGORILER } from "../data/katalog";
import { KARGO, URUNLER } from "../data/urunler";
import { useSepet } from "../lib/sepet";
import type { Gorunum, UrunVaryanti } from "../types";

const GORUNUMLER: [Gorunum, string][] = [
  ["on", "Ürün"],
  ["kullanim", "Kullanım"],
  ["olcu", "Ölçüler"],
];

export default function UrunDetay({ urun, varyant: ilk }: UrunVaryanti) {
  const [varyant, setVaryant] = useState(ilk);
  const [gorunum, setGorunum] = useState<Gorunum>("on");
  const [adet, setAdet] = useState(1);
  const { ekle, sepettekiAdet } = useSepet();
  const kategori = KATEGORILER.find((k) => k.id === urun.kategori)!;
  const kalan = varyant.stok - sepettekiAdet(varyant.sku);
  const secilenAdet = Math.max(1, Math.min(adet, kalan));

  const sec = (sira: number, deger: string) => {
    const secim = varyant.secim.with(sira, deger);
    const yeni = urun.varyantlar.find((v) => v.secim.every((s, i) => s === secim[i]))!;
    setVaryant(yeni);
    setAdet(1);
    // Adres seçili varyantı gösterir; sayfa yeniden açılınca aynı seçim gelir.
    window.history.replaceState(null, "", `#${yeni.sku}`);
  };

  return (
    <div className="kap mt-6">
      <nav aria-label="Konum" className="mb-6 flex flex-wrap gap-x-2 text-soluk">
        <a href="#" className="hover:text-saman">Ana sayfa</a>/
        <a href={`#kategori-${kategori.id}`} className="hover:text-saman">{kategori.ad}</a>/
        <span className="text-parsomen">{urun.ad}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Cizim urun={urun} varyant={varyant} gorunum={gorunum} className="aspect-square overflow-hidden rounded-sm border-8 border-deri" />
          <div className="mt-3 grid grid-cols-3 gap-3" role="group" aria-label="Ürün görselleri">
            {GORUNUMLER.map(([id, ad]) => (
              <button key={id} onClick={() => setGorunum(id)} aria-pressed={gorunum === id} className="group text-left">
                <Cizim
                  urun={urun}
                  varyant={varyant}
                  gorunum={id}
                  className="aspect-square overflow-hidden rounded-sm border-4 border-raf group-hover:border-kestane group-aria-pressed:border-saman"
                />
                <span className="group-aria-pressed:text-saman">{ad}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="font-gotik text-4xl font-semibold leading-tight sm:text-5xl">{urun.ad}</h1>
          <p className="mt-2 text-lg">{varyant.secim.join(", ")}</p>
          <p className="text-soluk">SKU: {varyant.sku}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Fiyat varyant={varyant} buyuk />
            <span className="rounded-xs bg-rubrik px-2 py-0.5 font-bold">%20 indirim</span>
          </div>
          <p className="text-soluk">KDV dahil</p>

          {urun.secenekler.map((ad, i) => (
            <fieldset key={ad} className="mt-6">
              <legend className="mb-2 font-bold">{ad}</legend>
              <div className="flex flex-wrap gap-2">
                {[...new Set(urun.varyantlar.map((v) => v.secim[i]))].map((deger) => (
                  <label
                    key={deger}
                    className="flex min-h-11 cursor-pointer items-center rounded-sm border border-kestane px-4 hover:bg-raf has-checked:border-saman has-checked:bg-deri has-checked:text-saman has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-saman"
                  >
                    <input
                      type="radio"
                      name={ad}
                      className="sr-only"
                      checked={varyant.secim[i] === deger}
                      onChange={() => sec(i, deger)}
                    />
                    {deger}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <p className="mt-6" aria-live="polite">
            <strong className={varyant.stok <= 15 ? "text-[#f0977c]" : "text-[#b4c48a]"}>
              {varyant.stok <= 15 ? `Son ${varyant.stok} adet` : `Stokta ${varyant.stok} adet var`}
            </strong>
            {kalan <= 0 && ". Hepsi sepetinde."}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Adet deger={secilenAdet} enCok={kalan} degistir={setAdet} etiket="Adet" />
            <button className="dugme flex-1" disabled={kalan <= 0} onClick={() => { ekle(varyant.sku, secilenAdet); setAdet(1); }}>
              Sepete ekle
            </button>
          </div>
          <p className="mt-3 text-soluk">
            {varyant.indirimli * secilenAdet >= KARGO.ucretsizAltLimit
              ? "Bu ürünle kargo ücretsiz."
              : `Kargo ${KARGO.ucret} TL, sepetin ${KARGO.ucretsizAltLimit} TL olursa ücretsiz.`}
          </p>

          <h2 className="mt-10 font-gotik text-3xl font-semibold text-saman">Ürün açıklaması</h2>
          <p className="aciklama mt-2 text-lg leading-relaxed">{urun.aciklama}</p>
        </div>
      </div>

      <section className="mt-16" aria-labelledby="bilgiler">
        <h2 id="bilgiler" className="baslik mb-6">
          Ürün bilgileri
        </h2>
        <dl className="border-t border-deri">
          {Object.entries(urun.bilgi).map(([ad, metin]) => (
            <div key={ad} className="grid gap-x-8 gap-y-1 border-b border-deri py-4 sm:grid-cols-[13rem_1fr]">
              <dt className="font-bold text-saman">{ad}</dt>
              <dd className="max-w-[70ch] whitespace-pre-line">{metin}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16" aria-labelledby="diger">
        <h2 id="diger" className="baslik mb-8">
          Yanına yakışanlar
        </h2>
        <ul className="grid gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {URUNLER.filter((u) => u.kategori !== urun.kategori)
            .slice(0, 3)
            .map((u) => (
              <UrunKarti key={u.sku} urun={u} />
            ))}
        </ul>
      </section>
    </div>
  );
}

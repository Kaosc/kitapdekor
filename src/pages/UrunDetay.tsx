import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Adet from "../components/Adet";
import Fiyat from "../components/Fiyat";
import Gorsel, { gorselYolu } from "../components/Gorsel";
import OlcuCizimi from "../components/OlcuCizimi";
import UrunIzgarasi from "../components/UrunIzgarasi";
import { enUygun, KATEGORILER } from "../data/katalog";
import { POLITIKALAR } from "../data/politikalar";
import { KARGO, URUNLER } from "../data/urunler";
import { useSepet } from "../lib/sepet";
import type { UrunVaryanti } from "../types";

type Gorunum = "urun" | "yakin" | "olcu";

const GORUNUMLER: [Gorunum, string][] = [
  ["urun", "Ürün"],
  ["yakin", "Yakından"],
  ["olcu", "Ölçüler"],
];

// Yakından bakınca fotoğrafın büyütüleceği nokta
const YAKIN_NOKTA: Record<string, string> = {
  "KD-KLF-01": "62% 48%",
  "KD-KLF-02": "66% 50%",
  "KD-AYR-01": "42% 32%",
  "KD-AYR-02": "52% 48%",
  "KD-ISK-01": "56% 6%",
  "KD-ISK-02": "44% 100%",
};

export default function UrunDetay({ urun, varyant: ilk }: UrunVaryanti) {
  const [varyant, setVaryant] = useState(ilk);
  const [gorunum, setGorunum] = useState<Gorunum>("urun");
  const [adet, setAdet] = useState(1);
  const { ekle, sepettekiAdet } = useSepet();
  const kategori = KATEGORILER.find((k) => k.id === urun.kategori)!;
  const kalan = varyant.stok - sepettekiAdet(varyant.sku);
  const secilenAdet = Math.max(1, Math.min(adet, kalan));

  // Renk değişince yeni fotoğraf beklemeden gelsin diye hepsi önden yüklenir.
  useEffect(() => {
    for (const v of urun.varyantlar) new Image().src = gorselYolu(v.sku);
  }, [urun]);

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
        <a href="#" className="hover:text-saman">
          Ana sayfa
        </a>
        /
        <a href={`#kategori-${kategori.id}`} className="hover:text-saman">
          {kategori.ad}
        </a>
        /<span className="text-parsomen">{urun.ad}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-sm border-8 border-deri">
            {/* Yeni fotoğraf eskisinin üstünde belirir, arada boşluk görünmez. */}
            <AnimatePresence initial={false}>
              <motion.div
                key={gorunum === "olcu" ? `olcu-${varyant.sku}` : varyant.sku}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { delay: 0.35, duration: 0.05 } }}
                transition={{ duration: 0.35 }}
              >
                {gorunum === "olcu" ? (
                  <OlcuCizimi urun={urun} varyant={varyant} className="size-full" />
                ) : (
                  <motion.img
                    src={gorselYolu(varyant.sku)}
                    alt={`${urun.ad}, ${varyant.secim.join(", ")}`}
                    width={1024}
                    height={1024}
                    className="size-full object-cover"
                    style={{
                      transformOrigin: YAKIN_NOKTA[urun.sku],
                      // Büyük fotoğraf inene kadar listede zaten yüklenmiş küçüğü görünür.
                      background: `url(${gorselYolu(`${varyant.sku}-kucuk`)}) center / cover`,
                    }}
                    initial={false}
                    animate={{ scale: gorunum === "yakin" ? 2 : 1 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3" role="group" aria-label="Ürün görselleri">
            {GORUNUMLER.map(([id, ad]) => (
              <button key={id} onClick={() => setGorunum(id)} aria-pressed={gorunum === id} className="group text-left">
                <div className="aspect-square overflow-hidden rounded-sm border-4 border-raf transition-colors group-hover:border-kestane group-aria-pressed:border-saman">
                  {id === "olcu" ? (
                    <OlcuCizimi urun={urun} varyant={varyant} className="size-full" />
                  ) : (
                    <div
                      className="size-full"
                      style={id === "yakin" ? { scale: 2, transformOrigin: YAKIN_NOKTA[urun.sku] } : undefined}
                    >
                      <Gorsel varyant={varyant} sizes="12rem" className="size-full" />
                    </div>
                  )}
                </div>
                <span className="group-aria-pressed:text-saman">{ad}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="font-gotik text-4xl font-semibold leading-tight sm:text-5xl">{urun.ad}</h1>
          <p className="mt-2 text-lg">{varyant.secim.join(", ")}</p>
          <p className="text-soluk">SKU: {varyant.sku}</p>
          <motion.div
            key={varyant.sku}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: 1 }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <Fiyat varyant={varyant} buyuk />
            <span className="rounded-xs bg-rubrik px-2 py-0.5 font-bold">%20 indirim</span>
          </motion.div>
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
            <button
              className="dugme flex-1"
              disabled={kalan <= 0}
              onClick={() => {
                ekle(varyant.sku, secilenAdet);
                setAdet(1);
              }}
            >
              Sepete ekle
            </button>
          </div>
          <p className="mt-3 text-soluk">
            {varyant.indirimli * secilenAdet >= KARGO.ucretsizAltLimit
              ? "Bu ürünle kargo ücretsiz."
              : `Kargo ${KARGO.ucret} TL, sepetin ${KARGO.ucretsizAltLimit} TL olursa ücretsiz.`}{" "}
            <a href="#iade-politikasi" className="underline underline-offset-4 hover:text-saman">
              14 gün içinde iade
            </a>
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
          <div className="grid gap-x-8 gap-y-1 border-b border-deri py-4 sm:grid-cols-[13rem_1fr]">
            <dt className="font-bold text-saman">Ayrıntılar</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-1">
              {POLITIKALAR.filter((p) => p.urunBilgisi).map((p) => (
                <a key={p.id} href={`#${p.id}`} className="underline underline-offset-4 hover:text-saman">
                  {p.ad}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-16" aria-labelledby="diger">
        <h2 id="diger" className="baslik mb-8">
          Yanına yakışanlar
        </h2>
        <UrunIzgarasi
          kartlar={URUNLER.filter((u) => u.kategori !== urun.kategori)
            .slice(0, 3)
            .map((u) => ({ urun: u, varyant: enUygun(u) }))}
          className="gap-y-12 lg:grid-cols-3"
        />
      </section>
    </div>
  );
}

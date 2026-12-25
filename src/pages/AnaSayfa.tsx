import { useMemo, useState, type CSSProperties } from "react";
import Cizim from "../components/Cizim";
import UrunKarti from "../components/UrunKarti";
import { ISLETME } from "../data/isletme";
import { KATEGORILER, ONE_CIKANLAR, varyantAl } from "../data/katalog";
import { URUNLER } from "../data/urunler";
import { kitaplik, okumaMasasi } from "../lib/cizim";

const ISIKLAR = [
  { ad: "Sarı ışık", renk: "#ffc862" },
  { ad: "Beyaz ışık", renk: "#e9f0f4" },
  { ad: "Kapalı", renk: null },
];

const PANEL_RENKLERI = { kilif: "bg-[#5a1c21]", ayrac: "bg-[#5c421d]", isik: "bg-[#2e3524]" };

export default function AnaSayfa() {
  return (
    <>
      <Hero />
      <section className="kap mt-16" aria-labelledby="one-cikan">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 id="one-cikan" className="baslik">
            Öne çıkan ürünler
          </h2>
          <a href="#urunler" className="shrink-0 py-2 text-saman underline underline-offset-4">
            Tümünü gör
          </a>
        </div>
        <ul className="grid gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {ONE_CIKANLAR.map((sku) => {
            const { urun, varyant } = varyantAl(sku);
            return <UrunKarti key={sku} urun={urun} vitrin={varyant} />;
          })}
        </ul>
      </section>
      <section className="kap mt-20" aria-labelledby="kategoriler">
        <h2 id="kategoriler" className="baslik mb-8">
          Kategoriler
        </h2>
        <ul className="grid gap-4 lg:grid-cols-3">
          {KATEGORILER.map((k) => {
            const { urun, varyant } = varyantAl(k.ornek);
            return (
              <li key={k.id}>
                <a href={`#kategori-${k.id}`} className={`group flex h-44 overflow-hidden rounded-r-lg rounded-l-xs border-l-[14px] border-black/35 ${PANEL_RENKLERI[k.id]}`}>
                  <div className="flex flex-1 flex-col justify-center px-6">
                    <h3 className="font-gotik text-3xl font-semibold leading-none group-hover:underline">{k.ad}</h3>
                    <p className="mt-2">{k.metin}</p>
                    <p className="text-parsomen/75">{URUNLER.filter((u) => u.kategori === k.id).length} ürün</p>
                  </div>
                  <Cizim urun={urun} varyant={varyant} className="w-44 shrink-0" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="kap mt-20" aria-label="Alışveriş koşulları">
        <dl className="grid gap-8 border-y border-deri py-10 sm:grid-cols-3">
          {[
            ["Ücretsiz kargo", "150 TL ve üzeri siparişlerde kargo ücreti ödemezsin."],
            ["1–3 iş günü", "Siparişin ortalama bu sürede elinde olur."],
            ["14 gün iade", "Kullanılmamış ürünü orijinal ambalajıyla iade edebilirsin."],
          ].map(([baslik, metin]) => (
            <div key={baslik}>
              <dt className="font-gotik text-2xl font-semibold text-saman">{baslik}</dt>
              <dd className="mt-1 max-w-xs">{metin}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

function Hero() {
  const [isik, setIsik] = useState(ISIKLAR[0]);
  const raflar = useMemo(() => kitaplik(), []);
  const masa = useMemo(() => okumaMasasi(), []);

  return (
    <section className="hero relative isolate overflow-hidden" data-kapali={!isik.renk} style={{ "--isik": isik.renk ?? "#4b4238" } as CSSProperties}>
      <div className="absolute inset-0 -z-20 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: raflar }} />
      <div className="hero-golge absolute inset-0 -z-10" />
      <div className="kap grid items-center gap-x-8 gap-y-6 py-12 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div>
          <h1 className="max-w-[13ch] font-gotik text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
            {ISLETME.heroBaslik}
          </h1>
          <p className="mt-5 max-w-md text-xl leading-relaxed">{ISLETME.heroMetin}</p>
          <a href="#urunler" className="dugme mt-7">
            Ürünlere göz at
          </a>
        </div>
        <div className="mx-auto w-full max-w-md">
          <div className="relative">
            <div className="hero-isik" />
            <div className="hero-masa relative" dangerouslySetInnerHTML={{ __html: masa }} />
          </div>
          <div role="group" aria-label="Okuma ışığını dene" className="mt-3 flex justify-center">
            {ISIKLAR.map((i) => (
              <button
                key={i.ad}
                onClick={() => setIsik(i)}
                aria-pressed={i === isik}
                className="h-11 border border-kestane bg-ceviz/85 px-4 first:rounded-l-sm last:rounded-r-sm not-first:border-l-0 hover:bg-deri aria-pressed:bg-saman aria-pressed:font-bold aria-pressed:text-ceviz"
              >
                {i.ad}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

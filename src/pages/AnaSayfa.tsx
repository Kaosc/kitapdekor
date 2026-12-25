import { motion } from "motion/react";
import { useState } from "react";
import Gorsel, { gorselYolu } from "../components/Gorsel";
import UrunIzgarasi from "../components/UrunIzgarasi";
import { ISLETME } from "../data/isletme";
import { KATEGORILER, ONE_CIKANLAR, varyantAl } from "../data/katalog";
import { URUNLER } from "../data/urunler";

const ISIKLAR = [
  { ad: "Sarı ışık", gorsel: "hero-sari" },
  { ad: "Beyaz ışık", gorsel: "hero-beyaz" },
  { ad: "Kapalı", gorsel: "hero-kapali" },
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
        <UrunIzgarasi kartlar={ONE_CIKANLAR.map(varyantAl)} className="gap-y-12 lg:grid-cols-4" />
      </section>
      <section className="kap mt-20" aria-labelledby="kategoriler">
        <h2 id="kategoriler" className="baslik mb-8">
          Kategoriler
        </h2>
        <ul className="grid gap-4 lg:grid-cols-3">
          {KATEGORILER.map((k) => {
            return (
              <li key={k.id}>
                <a href={`#kategori-${k.id}`} className={`group flex h-44 overflow-hidden rounded-r-lg rounded-l-xs border-l-[14px] border-black/35 ${PANEL_RENKLERI[k.id]}`}>
                  <div className="flex flex-1 flex-col justify-center px-6">
                    <h3 className="font-gotik text-3xl font-semibold leading-none group-hover:underline">{k.ad}</h3>
                    <p className="mt-2">{k.metin}</p>
                    <p className="text-parsomen/75">{URUNLER.filter((u) => u.kategori === k.id).length} ürün</p>
                  </div>
                  <Gorsel
                    varyant={varyantAl(k.ornek).varyant}
                    sizes="11rem"
                    className="h-full w-44 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
                  />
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

  return (
    <section className="relative isolate flex flex-col overflow-hidden md:min-h-[36rem] md:justify-center">
      <div className="hero-foto relative order-last aspect-[4/3] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        {ISIKLAR.map((i) => (
          <motion.img
            key={i.ad}
            src={gorselYolu(i.gorsel)}
            alt=""
            width={1600}
            height={900}
            className="absolute inset-0 size-full object-cover object-[92%_30%]"
            initial={false}
            animate={{ opacity: i === isik ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />
        ))}
      </div>
      <div className="kap pt-12 pb-6 md:py-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="max-w-[13ch] font-gotik text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
            {ISLETME.heroBaslik}
          </h1>
          <p className="mt-5 max-w-md text-xl leading-relaxed">{ISLETME.heroMetin}</p>
          <a href="#urunler" className="dugme mt-7">
            Ürünlere göz at
          </a>
        </motion.div>
      </div>
      <div role="group" aria-label="Okuma ışığını dene" className="absolute right-5 bottom-5 z-10 flex">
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
    </section>
  );
}

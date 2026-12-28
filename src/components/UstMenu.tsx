import { motion } from "motion/react";
import type { FormEvent } from "react";
import { useSepet } from "../lib/sepet";
import { KATEGORILER } from "../data/katalog";
import { POLITIKALAR } from "../data/politikalar";

const BAGLANTILAR = [
  ["", "Ana sayfa"],
  ["urunler", "Tüm ürünler"],
  ...KATEGORILER.map((k) => [`kategori-${k.id}`, k.ad]),
  ["hakkimizda", "Hakkımızda"],
  [POLITIKALAR[0].id, "Politikalar"],
];

interface Props {
  rota: string;
  arama: string;
  setArama: (arama: string) => void;
}

export default function UstMenu({ rota, arama, setArama }: Props) {
  const { adet, setAcik } = useSepet();
  // Menüde tek "Politikalar" bağlantısı var; hangi politika açık olursa olsun seçili görünür.
  const secili = POLITIKALAR.some((p) => p.id === rota) ? POLITIKALAR[0].id : rota;

  const ara = (e: FormEvent) => {
    e.preventDefault();
    window.location.hash = "urunler";
  };

  return (
    <header className="sticky top-0 z-20 border-b-4 border-raf bg-ceviz/95 backdrop-blur-sm">
      <div className="kap flex flex-wrap items-center gap-x-6 gap-y-3 py-3">
        <a href="#" className="flex items-center gap-2.5" aria-label="KitapDekor ana sayfa">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="size-10" />
          <span className="font-gotik text-3xl font-semibold leading-none text-saman">KitapDekor</span>
        </a>
        <form onSubmit={ara} role="search" className="order-last flex w-full sm:order-none sm:ml-auto sm:w-72">
          <input
            type="search"
            aria-label="Ürün ara"
            placeholder="Kılıf, ayraç, ışık ara"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            className="h-11 w-full rounded-l-sm border border-r-0 border-deri bg-raf px-3 placeholder:text-soluk"
          />
          <button className="h-11 rounded-r-sm bg-deri px-4 font-bold hover:bg-kestane">Ara</button>
        </form>
        <button
          onClick={() => setAcik(true)}
          className="ml-auto flex h-11 items-center gap-2 rounded-sm border border-saman/60 px-4 font-bold text-saman hover:bg-raf sm:ml-0"
        >
          Sepet
          <motion.span
            key={adet}
            initial={{ scale: 1.45 }}
            animate={{ scale: 1 }}
            className="grid h-6 min-w-6 place-items-center rounded-full bg-rubrik px-1.5 text-sm text-parsomen"
          >
            {adet}
          </motion.span>
        </button>
      </div>
      <nav aria-label="Ana menü" className="bg-raf/70">
        <ul className="kap flex gap-x-7 overflow-x-auto whitespace-nowrap">
          {BAGLANTILAR.map(([hedef, ad]) => (
            <li key={hedef}>
              <a
                href={`#${hedef}`}
                onClick={() => setArama("")}
                aria-current={secili === hedef ? "page" : undefined}
                className="block border-b-2 border-transparent py-2.5 hover:text-saman aria-[current=page]:border-saman aria-[current=page]:text-saman"
              >
                {ad}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

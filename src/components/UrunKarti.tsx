import Fiyat from "./Fiyat";
import Gorsel from "./Gorsel";
import type { UrunVaryanti } from "../types";

export default function UrunKarti({ urun, varyant }: UrunVaryanti) {
  return (
    <a href={`#${varyant.sku}`} className="group flex h-full flex-col">
      <div className="px-5">
        <div className="kemer aspect-square overflow-hidden">
          <Gorsel
            varyant={varyant}
            sizes="(min-width: 1024px) 23rem, (min-width: 480px) 45vw, 90vw"
            className="size-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>
      <div className="raf-tahtasi" />
      <div className="flex flex-1 flex-col px-5 pt-5">
        <h3 className="font-gotik text-2xl font-semibold leading-tight group-hover:text-saman">{urun.ad}</h3>
        <p className="mb-2 text-soluk">{urun.varyantlar.length} seçenek</p>
        <div className="mt-auto">
          <Fiyat varyant={varyant} />
        </div>
      </div>
    </a>
  );
}

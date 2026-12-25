import Cizim from "./Cizim";
import Fiyat from "./Fiyat";
import { enUygun } from "../data/katalog";
import type { Urun, Varyant } from "../types";

export default function UrunKarti({ urun, vitrin = enUygun(urun) }: { urun: Urun; vitrin?: Varyant }) {
  return (
    <li className="flex flex-col">
      <a href={`#${vitrin.sku}`} className="group flex flex-1 flex-col">
        <div className="px-5">
          <Cizim
            urun={urun}
            varyant={vitrin}
            className="kemer aspect-square overflow-hidden transition-[filter] group-hover:brightness-110"
          />
        </div>
        <div className="raf-tahtasi" />
        <div className="flex flex-1 flex-col px-5 pt-5">
          <h3 className="font-gotik text-2xl font-semibold leading-tight group-hover:text-saman">{urun.ad}</h3>
          <p className="mb-2 text-soluk">{urun.varyantlar.length} seçenek</p>
          <div className="mt-auto">
            <Fiyat varyant={vitrin} />
          </div>
        </div>
      </a>
    </li>
  );
}

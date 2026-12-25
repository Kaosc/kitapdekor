import { fiyatYaz } from "../data/katalog";
import type { Varyant } from "../types";

export default function Fiyat({ varyant, buyuk = false }: { varyant: Varyant; buyuk?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      <span className={`font-bold text-saman ${buyuk ? "text-4xl" : "text-xl"}`}>
        {fiyatYaz(varyant.indirimli)}
      </span>
      <s className="text-soluk">
        <span className="sr-only">İndirimsiz fiyat </span>
        {fiyatYaz(varyant.fiyat)}
      </s>
    </p>
  );
}

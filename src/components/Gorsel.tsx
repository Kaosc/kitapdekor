import type { Varyant } from "../types";

export const gorselYolu = (ad: string) => `${import.meta.env.BASE_URL}gorseller/${ad}.webp`;

interface Props {
  varyant: Varyant;
  sizes: string;
  className?: string;
}

// Ürün adı her zaman fotoğrafın yanında yazdığı için alt metni boştur.
export default function Gorsel({ varyant, sizes, className = "" }: Props) {
  return (
    <img
      src={gorselYolu(varyant.sku)}
      srcSet={`${gorselYolu(`${varyant.sku}-kucuk`)} 480w, ${gorselYolu(varyant.sku)} 1024w`}
      sizes={sizes}
      width={1024}
      height={1024}
      alt=""
      className={`object-cover ${className}`}
    />
  );
}

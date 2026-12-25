interface Props {
  deger: number;
  enAz?: number;
  enCok: number;
  degistir: (adet: number) => void;
  etiket: string;
}

export default function Adet({ deger, enAz = 1, enCok, degistir, etiket }: Props) {
  const dugme = "grid size-11 place-items-center text-xl hover:bg-deri disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div role="group" aria-label={etiket} className="inline-flex items-center rounded-sm border border-kestane">
      <button type="button" className={dugme} onClick={() => degistir(deger - 1)} disabled={deger <= enAz} aria-label="Azalt">
        −
      </button>
      <output className="min-w-9 text-center font-bold">{deger}</output>
      <button type="button" className={dugme} onClick={() => degistir(deger + 1)} disabled={deger >= enCok} aria-label="Artır">
        +
      </button>
    </div>
  );
}

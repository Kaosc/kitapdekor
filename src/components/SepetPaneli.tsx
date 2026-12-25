import { useEffect, useRef } from "react";
import { useSepet } from "../lib/sepet";
import { BosSepet, SepetOzeti, SepetSatirlari } from "./SepetIcerik";

export default function SepetPaneli({ rota }: { rota: string }) {
  const { acik, setAcik, adet } = useSepet();
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (acik) panel.current?.showModal();
    else panel.current?.close();
  }, [acik]);

  // Panelden bir bağlantıya gidilince kapanır.
  useEffect(() => setAcik(false), [rota, setAcik]);

  return (
    <dialog
      ref={panel}
      aria-labelledby="sepet-baslik"
      onClose={() => setAcik(false)}
      onClick={(e) => {
        if (e.target === panel.current || (e.target as Element).closest("a")) setAcik(false);
      }}
      className="sepet-paneli m-0 ml-auto h-dvh max-h-none w-full max-w-md border-l-8 border-deri bg-raf text-parsomen"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-deri px-6 py-4">
          <h2 id="sepet-baslik" className="font-gotik text-3xl font-semibold">
            Sepetin{adet > 0 && ` (${adet})`}
          </h2>
          <button onClick={() => setAcik(false)} className="h-11 px-2 underline underline-offset-4 hover:text-saman">
            Kapat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6">{adet ? <SepetSatirlari /> : <BosSepet />}</div>
        {adet > 0 && (
          <div className="border-t border-deri px-6 py-5">
            <SepetOzeti />
            <a href="#sepet" className="dugme mt-4 w-full">
              Sepete git
            </a>
          </div>
        )}
      </div>
    </dialog>
  );
}

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useSepet } from "../lib/sepet";
import { BosSepet, SepetOzeti, SepetSatirlari } from "./SepetIcerik";

export default function SepetPaneli({ rota }: { rota: string }) {
  const { acik, setAcik } = useSepet();

  // Panelden bir bağlantıya gidilince kapanır.
  useEffect(() => setAcik(false), [rota, setAcik]);

  return <AnimatePresence>{acik && <Panel kapat={() => setAcik(false)} />}</AnimatePresence>;
}

function Panel({ kapat }: { kapat: () => void }) {
  const { adet } = useSepet();
  const pencere = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const p = pencere.current!;
    p.showModal();
    return () => p.close();
  }, []);

  return (
    <dialog
      ref={pencere}
      aria-labelledby="sepet-baslik"
      onCancel={(e) => {
        e.preventDefault();
        kapat();
      }}
      onClose={() => {
        if (!pencere.current?.open) kapat();
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) kapat();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-parsomen backdrop:bg-transparent"
    >
      <motion.div
        className="absolute inset-0 bg-[#0a0502]/70"
        onClick={kapat}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l-8 border-deri bg-raf"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between border-b border-deri px-6 py-4">
          <h2 id="sepet-baslik" className="font-gotik text-3xl font-semibold">
            Sepetin{adet > 0 && ` (${adet})`}
          </h2>
          <button onClick={kapat} className="h-11 px-2 underline underline-offset-4 hover:text-saman">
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
      </motion.div>
    </dialog>
  );
}

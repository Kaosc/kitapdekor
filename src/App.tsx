import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import AltBilgi from "./components/AltBilgi";
import SepetPaneli from "./components/SepetPaneli";
import UstMenu from "./components/UstMenu";
import { KATEGORILER, varyantBul } from "./data/katalog";
import { POLITIKALAR } from "./data/politikalar";
import { useRota } from "./lib/rota";
import AnaSayfa from "./pages/AnaSayfa";
import Hakkimizda from "./pages/Hakkimizda";
import PolitikaSayfasi from "./pages/PolitikaSayfasi";
import Sepet from "./pages/Sepet";
import UrunDetay from "./pages/UrunDetay";
import Urunler from "./pages/Urunler";

function sayfaBul(rota: string, arama: string, setArama: (arama: string) => void): [string | null, ReactNode] {
  const bulunan = varyantBul(rota);
  if (bulunan) return [bulunan.urun.ad, <UrunDetay {...bulunan} />];
  if (rota === "sepet") return ["Sepet", <Sepet />];
  if (rota === "hakkimizda" || rota === "iletisim")
    return ["Hakkımızda", <Hakkimizda iletisimeGit={rota === "iletisim"} />];
  const politika = POLITIKALAR.find((p) => p.id === rota);
  if (politika) return [politika.ad, <PolitikaSayfasi politika={politika} />];
  const kategori = KATEGORILER.find((k) => rota === `kategori-${k.id}`);
  if (kategori || rota === "urunler")
    return [kategori?.ad ?? "Tüm ürünler", <Urunler kategoriId={kategori?.id} arama={arama} setArama={setArama} />];
  return [null, <AnaSayfa />];
}

export default function App() {
  const rota = useRota();
  const [arama, setArama] = useState("");
  const [baslik, sayfa] = sayfaBul(rota, arama, setArama);
  // Kategoriler aynı sayfada süzülür; diğer adreslerde sayfa yumuşakça değişir.
  const sayfaAnahtari = rota === "urunler" || rota.startsWith("kategori-") ? "liste" : rota;

  useEffect(() => {
    document.title = baslik ? `${baslik} | KitapDekor` : "KitapDekor";
  }, [baslik]);

  return (
    <>
      <UstMenu rota={rota} arama={arama} setArama={setArama} />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main
          key={sayfaAnahtari}
          className="min-h-[75vh]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          {sayfa}
        </motion.main>
      </AnimatePresence>
      <AltBilgi />
      <SepetPaneli rota={rota} />
    </>
  );
}

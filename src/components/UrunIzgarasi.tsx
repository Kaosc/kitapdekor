import { AnimatePresence, motion } from "motion/react";
import UrunKarti from "./UrunKarti";
import type { UrunVaryanti } from "../types";

// Kartlar sırayla belirir; liste süzülünce veya sıralanınca yeni yerlerine kayar.
export default function UrunIzgarasi({ kartlar, className }: { kartlar: UrunVaryanti[]; className: string }) {
  return (
    <ul className={`relative grid min-[480px]:grid-cols-2 ${className}`}>
      <AnimatePresence mode="popLayout">
        {kartlar.map((kart, i) => (
          <motion.li
            key={kart.urun.sku}
            layout="position"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: (i % 4) * 0.06 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            viewport={{ once: true }}
          >
            <UrunKarti {...kart} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

// gorseller/ klasöründeki PNG'lerden site için hafif WebP kopyaları üretir.
// Bir görseli değiştirmek için aynı adla yeni PNG koymak yeterlidir.
import { mkdir, readdir, stat } from "node:fs/promises";
import sharp from "sharp";

const KAYNAK = "gorseller";
const HEDEF = "public/gorseller";

const degisme = (yol) => stat(yol).then((s) => s.mtimeMs, () => 0);

await mkdir(HEDEF, { recursive: true });
for (const dosya of await readdir(KAYNAK)) {
  if (!dosya.endsWith(".png")) continue;
  const ad = dosya.slice(0, -4);
  const boylar = ad.startsWith("hero-") ? [["", 1600]] : [["", 1024], ["-kucuk", 480]];
  for (const [ek, en] of boylar) {
    const hedef = `${HEDEF}/${ad}${ek}.webp`;
    if ((await degisme(hedef)) > (await degisme(`${KAYNAK}/${dosya}`))) continue;
    await sharp(`${KAYNAK}/${dosya}`).resize({ width: en, withoutEnlargement: true }).webp({ quality: 80 }).toFile(hedef);
  }
}

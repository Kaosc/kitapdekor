import { ISLETME } from "../data/isletme";
import { KATEGORILER } from "../data/katalog";
import { POLITIKALAR } from "../data/politikalar";

export default function AltBilgi() {
  return (
    <footer className="mt-24 border-t-8 border-deri bg-raf">
      <div className="kap grid gap-10 py-12 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1.2fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <p className="font-gotik text-3xl font-semibold text-saman">{ISLETME.ad}</p>
          <p className="mt-2 max-w-xs text-soluk">
            Kitabını yanından ayırmayanlar için kılıf, ayraç ve okuma ışığı.
          </p>
        </div>
        <Sutun baslik="Ürünler" baglantilar={KATEGORILER.map((k) => [`#kategori-${k.id}`, k.ad])} />
        <Sutun baslik="Politikalar" baglantilar={POLITIKALAR.map((p) => [`#${p.id}`, p.ad])} />
        <Sutun baslik="Kurumsal" baglantilar={[["#hakkimizda", "Hakkımızda"], ["#iletisim", "İletişim"]]} />
        <Sutun baslik="Bizi izle" baglantilar={ISLETME.sosyal.map((s) => [s.url, s.ad])} />
      </div>
    </footer>
  );
}

function Sutun({ baslik, baglantilar }: { baslik: string; baglantilar: [url: string, ad: string][] }) {
  return (
    <div>
      <h2 className="font-gotik text-xl font-semibold text-saman">{baslik}</h2>
      <ul className="mt-2">
        {baglantilar.map(([url, ad]) => (
          <li key={url}>
            <a href={url} className="inline-block py-1 underline-offset-4 hover:underline" {...(url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
              {ad}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

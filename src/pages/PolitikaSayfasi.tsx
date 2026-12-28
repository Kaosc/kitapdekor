import { POLITIKALAR, type Politika } from "../data/politikalar";
import { URUNLER } from "../data/urunler";
import { enUygun } from "../data/katalog";

export default function PolitikaSayfasi({ politika }: { politika: Politika }) {
  const { id, ad, giris, bolumler, urunBilgisi } = politika;
  return (
    <div className="kap mt-10 grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
      <nav aria-label="Politikalar" className="hidden lg:sticky lg:top-36 lg:block lg:self-start">
        <ul className="border-l border-deri">
          {POLITIKALAR.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                aria-current={p.id === id ? "page" : undefined}
                className="-ml-px block border-l-4 border-transparent py-2 pl-4 hover:text-saman aria-[current=page]:border-saman aria-[current=page]:font-bold aria-[current=page]:text-saman"
              >
                {p.ad}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <article className="max-w-[70ch]">
        <h1 className="baslik">{ad}</h1>
        <p className="mt-4 text-xl leading-relaxed">{giris}</p>

        {bolumler.map(({ baslik, metin, liste }) => (
          <section key={baslik} className="mt-9">
            <h2 className="font-gotik text-2xl font-semibold text-saman">{baslik}</h2>
            {metin?.map((m) => (
              <p key={m} className="mt-2">
                {m}
              </p>
            ))}
            {liste && (
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-saman">
                {liste.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {urunBilgisi && (
          <section className="mt-12">
            <h2 className="font-gotik text-2xl font-semibold text-saman">{urunBilgisi.baslik}</h2>
            <dl className="mt-4 border-t border-deri">
              {URUNLER.map((urun) => (
                <div key={urun.sku} className="grid gap-x-8 gap-y-1 border-b border-deri py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-bold">
                    <a href={`#${enUygun(urun).sku}`} className="underline underline-offset-4 hover:text-saman">
                      {urun.ad}
                    </a>
                  </dt>
                  <dd>{urun.bilgi[urunBilgisi.alan]}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </article>
    </div>
  );
}

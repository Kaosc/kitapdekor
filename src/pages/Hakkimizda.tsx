import { useEffect, useRef, type ReactNode } from "react";
import { ISLETME } from "../data/isletme";

export default function Hakkimizda({ iletisimeGit }: { iletisimeGit: boolean }) {
  const iletisim = useRef<HTMLElement>(null);
  useEffect(() => {
    if (iletisimeGit) iletisim.current?.scrollIntoView();
  }, [iletisimeGit]);

  return (
    <div className="kap mt-10">
      <h1 className="baslik">Hakkımızda</h1>
      <p className="aciklama mt-4 max-w-[65ch] text-xl leading-relaxed">{ISLETME.hakkimizda}</p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {[
          ["Misyon", ISLETME.misyon, "bg-[#5a1c21]"],
          ["Vizyon", ISLETME.vizyon, "bg-[#5c421d]"],
        ].map(([ad, metin, renk]) => (
          <section key={ad} className={`rounded-r-lg rounded-l-xs border-l-[14px] border-black/35 p-7 ${renk}`}>
            <h2 className="font-gotik text-3xl font-semibold">{ad}</h2>
            <p className="mt-2 text-lg leading-relaxed">{metin}</p>
          </section>
        ))}
      </div>
      <section ref={iletisim} id="iletisim-bolumu" className="mt-16 scroll-mt-36" aria-labelledby="iletisim-baslik">
        <h2 id="iletisim-baslik" className="baslik">
          İletişim
        </h2>
        <dl className="mt-6 max-w-2xl border-t border-deri">
          {Object.entries(ISLETME.iletisim).map(([ad, deger]) => (
            <Satir key={ad} ad={ad}>
              {deger}
            </Satir>
          ))}
          {ISLETME.sosyal.map((s) => (
            <Satir key={s.ad} ad={s.ad}>
              <a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-saman">
                {s.hesap}
              </a>
            </Satir>
          ))}
        </dl>
        <p className="mt-4 text-soluk">İletişim bilgileri ve sosyal medya hesapları ders projesi için kurgulanmıştır.</p>
      </section>
    </div>
  );
}

function Satir({ ad, children }: { ad: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 border-b border-deri py-3 sm:grid-cols-[13rem_1fr]">
      <dt className="font-bold text-saman">{ad}</dt>
      <dd>{children}</dd>
    </div>
  );
}

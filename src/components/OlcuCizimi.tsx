import { useMemo } from "react";
import { olcuCizimi } from "../lib/olcuCizimi";
import type { UrunVaryanti } from "../types";

export default function OlcuCizimi({ urun, varyant, className = "" }: UrunVaryanti & { className?: string }) {
  const html = useMemo(() => olcuCizimi(urun, varyant), [urun, varyant]);
  return <div className={`[&>svg]:block [&>svg]:size-full ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

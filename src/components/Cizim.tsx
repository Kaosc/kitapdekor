import { useMemo } from "react";
import { cizim } from "../lib/cizim";
import type { Gorunum, UrunVaryanti } from "../types";

interface Props extends UrunVaryanti {
  gorunum?: Gorunum;
  className?: string;
}

export default function Cizim({ urun, varyant, gorunum = "on", className = "" }: Props) {
  const html = useMemo(() => cizim(urun, varyant, gorunum), [urun, varyant, gorunum]);
  return <div className={`[&>svg]:block [&>svg]:size-full ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

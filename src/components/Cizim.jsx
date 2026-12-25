import { useMemo } from "react";
import { cizim } from "../lib/cizim";

export default function Cizim({ urun, varyant, gorunum = "on", className = "" }) {
  const html = useMemo(() => cizim(urun, varyant, gorunum), [urun, varyant, gorunum]);
  return <div className={`[&>svg]:block [&>svg]:size-full ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

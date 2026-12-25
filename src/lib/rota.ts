import { useEffect, useState } from "react";

// GitHub Pages'te yenileme 404 vermesin diye sayfalar # ile ayrılır.
const oku = () => decodeURIComponent(window.location.hash.slice(1));

export function useRota() {
  const [rota, setRota] = useState(oku);
  useEffect(() => {
    const degisti = () => {
      setRota(oku());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", degisti);
    return () => window.removeEventListener("hashchange", degisti);
  }, []);
  return rota;
}

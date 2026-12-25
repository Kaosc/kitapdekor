// Ürün görselleri: her varyant için SVG çizim üretir.
// cizim(urun, varyant, gorunum) -> svg metni. gorunum: "on" | "kullanim" | "olcu"
import type { Gorunum, Urun, Varyant } from "../types";

let sayac = 0;

const svg = (icerik: string, baslik: string, zemin: "gece" | "parsomen") => {
  const id = "z" + ++sayac;
  const renk = zemin === "gece" ? ["#4a3524", "#1d130c"] : ["#d3bf8e", "#a08550"];
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${baslik}">
    <defs><radialGradient id="${id}" cx=".5" cy=".42" r=".75">
      <stop offset="0" stop-color="${renk[0]}"/><stop offset="1" stop-color="${renk[1]}"/></radialGradient></defs>
    <rect width="400" height="400" fill="url(#${id})"/>${icerik}</svg>`;
};

const olcuCizgisi = (x: number, y: number, w: number, h: number, en: string | number, boy: string | number) => `
  <g stroke="#3a2413" stroke-width="1.5" fill="none">
    <path d="M${x - 24} ${y}v${h}M${x - 30} ${y}h12M${x - 30} ${y + h}h12"/>
    <path d="M${x} ${y + h + 22}h${w}M${x} ${y + h + 16}v12M${x + w} ${y + h + 16}v12"/></g>
  <g fill="#2a190d" font-size="19" font-weight="700" font-family="Alegreya, serif" text-anchor="middle">
    <text x="${x - 34}" y="${y + h / 2}" transform="rotate(-90 ${x - 34} ${y + h / 2})">${boy} cm</text>
    <text x="${x + w / 2}" y="${y + h + 44}">${en} cm</text></g>`;

/* ---------- Kılıflar ---------- */

const KUMAS: Record<string, [ana: string, koyu: string, iplik: string]> = {
  "Siyah": ["#2b2826", "#171513", "#8d8172"],
  "Lacivert": ["#28385c", "#17213a", "#a3a9b5"],
  "Çiçek Desenli": ["#6d3338", "#45191f", "#e0c58f"],
  "Kahverengi": ["#7b4a26", "#4a2911", "#d9ac62"],
  "Bordo": ["#6e2027", "#3f0e14", "#d9ac62"],
};

const desenler = (id: string, renk: [string, string, string]) => {
  const [ana, koyu] = renk;
  const cicek = (x: number, y: number, r: number, c: string) =>
    `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288]
      .map((a) => `<ellipse cx="0" cy="${-r}" rx="${r * 0.62}" ry="${r}" fill="${c}" transform="rotate(${a})"/>`)
      .join("")}<circle r="${r * 0.5}" fill="#5a2a14"/></g>`;
  return `<defs>
    <pattern id="${id}d" width="4" height="4" patternUnits="userSpaceOnUse">
      <path d="M0 1h4M1 0v4" stroke="#fff" stroke-opacity=".07"/><path d="M0 3h4M3 0v4" stroke="#000" stroke-opacity=".16"/></pattern>
    <pattern id="${id}c" width="58" height="58" patternUnits="userSpaceOnUse">
      <path d="M15 17q12 14 28 27M15 17q-6 18-8 32" stroke="#8c9a63" stroke-width="2" fill="none"/>
      <path d="M28 32q10-7 11 1q-6 5-11-1M9 36q-9-2-6 7q7 1 6-7" fill="#8c9a63"/>
      ${cicek(15, 16, 7, "#e3c98f")}${cicek(44, 45, 6, "#d18a6d")}<circle cx="46" cy="13" r="2.4" fill="#e3c98f"/></pattern>
    <linearGradient id="${id}g"><stop offset="0" stop-color="${koyu}"/><stop offset=".07" stop-color="${ana}"/>
      <stop offset=".12" stop-color="${koyu}"/><stop offset=".17" stop-color="${ana}"/><stop offset="1" stop-color="${ana}"/></linearGradient>
    <linearGradient id="${id}i" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/>
      <stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
    <linearGradient id="${id}m" x2="0" y2="1"><stop offset="0" stop-color="#f0d596"/><stop offset="1" stop-color="#8d6426"/></linearGradient>
  </defs>`;
};

function kilif(deri: boolean, boy: string, renkAdi: string, gorunum: Gorunum) {
  const id = "k" + ++sayac;
  const renk = KUMAS[renkAdi];
  const [ana, koyu, iplik] = renk;
  const cicekli = renkAdi === "Çiçek Desenli";
  const buyuk = boy.startsWith("Büyük");
  const dolgu = (d: string) => `<path d="${d}" fill="url(#${id}g)"/>
    ${cicekli ? `<path d="${d}" fill="url(#${id}c)"/>` : ""}
    ${deri ? "" : `<path d="${d}" fill="url(#${id}d)"/>`}<path d="${d}" fill="url(#${id}i)"/>`;
  const kutu = (x: number, y: number, w: number, h: number, r = 8) =>
    `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`;
  const kalem = (x: number, y: number, b: number) => `<g><rect x="${x}" y="${y}" width="10" height="${b}" rx="4" fill="#2a1a10"/>
    <rect x="${x}" y="${y + 34}" width="10" height="5" fill="#d9ac62"/><rect x="${x + 7}" y="${y + 5}" width="3" height="30" rx="1.5" fill="#d9ac62"/>
    <path d="M${x + 1} ${y + b - 2}h8l-4 14z" fill="#d9ac62"/></g>`;

  if (gorunum === "kullanim") {
    // Açık hali: iç astar, kapak cepleri ve orta sırt
    const ic = deri ? "#9a7650" : "#8b7c66";
    const govde = kutu(38, 84, 324, 232, 10);
    return `${desenler(id, renk)}<ellipse cx="200" cy="330" rx="170" ry="12" opacity=".3"/>
      ${dolgu(govde)}<rect x="50" y="96" width="300" height="208" rx="5" fill="${ic}"/>
      <rect x="50" y="96" width="300" height="208" rx="5" fill="url(#${id}d)"/>
      <rect x="186" y="96" width="28" height="208" fill="#000" opacity=".16"/>
      ${dolgu("M50 96h72q8 104 0 208h-72z")}${dolgu("M350 96h-72q-8 104 0 208h72z")}
      <path d="M117 100q8 100 0 200M283 100q-8 100 0 200" fill="none" stroke="${iplik}" stroke-width="1.6" stroke-dasharray="6 4"/>
      <path d="M150 88v224" stroke="none"/>
      ${deri
        ? `<rect x="358" y="184" width="26" height="32" rx="8" fill="${koyu}"/><circle cx="373" cy="200" r="7" fill="url(#${id}m)"/>
           <rect x="192" y="150" width="17" height="26" rx="3" fill="${koyu}"/>${kalem(195, 116, 150)}<rect x="191" y="170" width="19" height="16" rx="3" fill="${ana}"/>`
        : `<rect x="340" y="84" width="8" height="232" fill="#15100c"/>`}`;
  }

  const k = 12;
  const [en, by] = buyuk ? [19, 27] : [13.5, 21];
  const w = en * k, h = by * k;
  const olcu = gorunum === "olcu";
  const x = (400 - w) / 2 + (olcu ? 18 : 0), y = (400 - h) / 2 - (olcu ? 14 : 0);
  const g = kutu(x, y, w, h);
  const cx = x + w * 0.56, cy = y + h / 2;
  const cepY = y + h * 0.56;
  const cep = `M${x + w * 0.17} ${cepY}h${w * 0.67}v${h * 0.4}h${-w * 0.67}z`;
  const ust = deri
    ? `<g fill="none" stroke="#1c0c05" stroke-opacity=".55" stroke-width="2">
         <rect x="${x + w * 0.2}" y="${y + 16}" width="${w * 0.72}" height="${h - 32}"/>
         <rect x="${x + w * 0.2 + 9}" y="${y + 25}" width="${w * 0.72 - 18}" height="${h - 50}"/>
         <path d="M${cx} ${cy - h * 0.27}L${cx + w * 0.23} ${cy}L${cx} ${cy + h * 0.27}L${cx - w * 0.23} ${cy}z"/></g>
       <g transform="translate(${cx} ${cy}) scale(${w / 190})" fill="none" stroke="${iplik}" stroke-opacity=".75" stroke-width="2">
         ${[0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M0 0C-22-16-15-38 0-44C15-38 22-16 0 0M0-10v-20"/>`).join("")}</g>
       ${kalem(x + w + 1, y + 26, h * 0.52)}
       <rect x="${x + w - 7}" y="${y + 66}" width="21" height="17" rx="4" fill="${koyu}"/>
       <path d="M${x + w + 5} ${cy + h * 0.2}h-40q-15 14 0 30h40z" fill="${koyu}" stroke="${iplik}" stroke-opacity=".6" stroke-dasharray="4 3"/>
       <circle cx="${x + w - 29}" cy="${cy + h * 0.2 + 15}" r="7.5" fill="url(#${id}m)"/><circle cx="${x + w - 29}" cy="${cy + h * 0.2 + 15}" r="3.5" fill="#8d6426"/>`
    : `<g transform="rotate(4 ${x + w * 0.35} ${cepY})"><rect x="${x + w * 0.3}" y="${cepY - 34}" width="26" height="60" fill="#dcc78f"/>
         <path d="M${x + w * 0.3 + 5} ${cepY - 27}h16M${x + w * 0.3 + 5} ${cepY - 21}h16" stroke="#7c2a22" stroke-width="2"/></g>
       <path d="${cep}" fill="#000" opacity=".3" transform="translate(0 -3)"/>${dolgu(cep).replaceAll(`url(#${id}g)`, ana)}
       <path d="M${x + w * 0.19} ${cepY + 6}h${w * 0.63}" stroke="${iplik}" stroke-width="1.6" stroke-dasharray="6 4"/>
       <rect x="${x + w * 0.88}" y="${y - 1}" width="8" height="${h + 2}" fill="#120d0a"/><rect x="${x + w * 0.88 + 1}" y="${y}" width="2" height="${h}" fill="#fff" opacity=".14"/>
       <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="5" fill="none" stroke="${iplik}" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="6 4"/>`;
  return `${desenler(id, renk)}
    <path d="${g}" fill="#000" opacity=".32" transform="translate(9 11)"/>
    <path d="${kutu(x + 6, y + 5, w - 1, h - 2, 4)}" fill="#e6d8b2"/>${dolgu(g)}${ust}
    ${olcu ? olcuCizgisi(x, y, w, h, String(en).replace(".", ","), by) : ""}`;
}

/* ---------- Açık kitap (kullanım görünümü) ---------- */

function acikKitap(kagit = "#e8dab4") {
  const satir = (x0: number, x1: number, egim: number) =>
    Array.from({ length: 11 }, (_, i) => {
      const y = 150 + i * 17;
      return `M${x0} ${y + (egim > 0 ? 6 : 0)}Q${(x0 + x1) / 2} ${y - 7} ${x1 - (i === 6 ? 40 : 0)} ${y + (egim > 0 ? 0 : 6)}`;
    }).join("");
  return `<path d="M22 122q88-22 178 6q90-28 178-6v232q-88-20-178 8q-90-28-178-8z" fill="#4a2a16"/>
    <path d="M32 114q84-22 168 8v232q-84-26-168-8z" fill="${kagit}"/><path d="M368 114q-84-22-168 8v232q84-26 168-8z" fill="${kagit}"/>
    <path d="M200 122v232q-22-9-40-12v-230q22 4 40 10zM200 122v232q22-9 40-12v-230q-22 4-40 10z" fill="#5b3a1c" opacity=".22"/>
    <path d="${satir(50, 180, 1)}${satir(220, 350, -1)}" stroke="#6b5233" stroke-width="2.4" stroke-opacity=".6" fill="none"/>
    <rect x="50" y="139" width="25" height="28" fill="${kagit}"/><text x="50" y="166" font-size="36" font-family="Grenze Gotisch, serif" font-weight="700" fill="#8f2f27">K</text>`;
}

/* ---------- Ayraçlar ---------- */

const METAL: Record<string, [acik: string, orta: string, koyu: string, puskul: string]> = {
  "Gold": ["#f3dc9a", "#c0913b", "#7a5317", "#8f2f27"],
  "Gümüş": ["#f1efe9", "#a9a8a4", "#5e5c59", "#2f3d5c"],
  "Antik Bronz": ["#c89a68", "#80532c", "#3f2510", "#4d5b35"],
  "Siyah": ["#56504b", "#2a2624", "#d6c9a8", "#1b1715"],
};

function metalAyrac(model: string, w: number, h: number) {
  const id = "m" + ++sayac;
  const [metal] = model.split(" - ");
  const [acik, orta, koyu, puskul] = METAL[metal];
  const c = w / 2;
  let motif;
  if (model.includes("Tüy")) {
    const tel = Array.from({ length: 15 }, (_, i) => {
      const y = 0.3 + i * 0.037, g = w * 0.33 * Math.sin(Math.PI * Math.min(1, 0.2 + i / 17));
      return `M${c} ${h * y + 14}q${-g * 0.6}-4 ${-g}-16M${c} ${h * y + 14}q${g * 0.6}-4 ${g}-16`;
    }).join("");
    motif = `<path d="M${c} ${h * 0.93}V${h * 0.24}"/><path d="${tel}"/><path d="M${c} ${h * 0.23}C${w * 0.05} ${h * 0.38} ${w * 0.08} ${h * 0.7} ${c} ${h * 0.86}C${w * 0.92} ${h * 0.7} ${w * 0.95} ${h * 0.38} ${c} ${h * 0.23}"/>`;
  } else if (model.includes("Yaprak")) {
    motif = `<path d="M${c} ${h * 0.94}V${h * 0.24}"/>` + [0.3, 0.42, 0.54, 0.66, 0.78].map((y) =>
      [-1, 1].map((s) => `<path fill="${koyu}" fill-opacity=".35" d="M${c} ${h * (y + 0.08)}q${s * w * 0.08} ${-h * 0.09} ${s * w * 0.36} ${-h * 0.1}q${-s * w * 0.02} ${h * 0.09} ${-s * w * 0.36} ${h * 0.1}"/>`).join("")).join("");
  } else {
    motif = [0.2, 0.35, 0.5, 0.65, 0.8].map((x, i) => `<path d="M${w * x} ${h * (0.3 + Math.abs(2 - i) * 0.05)}V${h * (0.92 - Math.abs(2 - i) * 0.05)}"/>`).join("");
  }
  return `<defs><linearGradient id="${id}" x2="1" y2=".6"><stop offset="0" stop-color="${orta}"/><stop offset=".35" stop-color="${acik}"/>
      <stop offset=".6" stop-color="${orta}"/><stop offset="1" stop-color="${acik}"/></linearGradient></defs>
    <path id="${id}p" d="M0 ${h}V${h * 0.16}Q0 ${h * 0.06} ${c} 0Q${w} ${h * 0.06} ${w} ${h * 0.16}V${h}z" fill="#000" opacity=".3" transform="translate(6 8)"/>
    <path d="M0 ${h}V${h * 0.16}Q0 ${h * 0.06} ${c} 0Q${w} ${h * 0.06} ${w} ${h * 0.16}V${h}z" fill="url(#${id})" stroke="${metal === "Siyah" ? "#0f0c0a" : koyu}"/>
    <g fill="none" stroke="${koyu}" stroke-width="${w / 42}" stroke-linecap="round">${motif}
      <path stroke-width="1.2" d="M${w * 0.06} ${h * 0.975}V${h * 0.17}Q${w * 0.06} ${h * 0.09} ${c} ${h * 0.035}Q${w * 0.94} ${h * 0.09} ${w * 0.94} ${h * 0.17}V${h * 0.975}z"/></g>
    <circle cx="${c}" cy="${h * 0.12}" r="${w * 0.08}" fill="#2a190d"/>
    <g stroke="${puskul}" fill="none" stroke-width="3"><path d="M${c} ${h * 0.12}C${w * 0.8} ${-h * 0.1} ${w * 1.35} ${-h * 0.06} ${w * 1.34} ${h * 0.14}"/>
      ${[-9, -6, -3, 0, 3, 6, 9].map((d) => `<path d="M${w * 1.34 + d * 0.5} ${h * 0.17}q${d * 0.3} ${h * 0.09} ${d} ${h * 0.2}"/>`).join("")}</g>
    <circle cx="${w * 1.34}" cy="${h * 0.155}" r="7" fill="${orta}"/><rect x="${w * 1.34 - 7}" y="${h * 0.185}" width="14" height="5" fill="${orta}"/>`;
}

function kartonAyrac(desen: string, w: number, h: number) {
  const kedi = desen.startsWith("Kedi");
  const baykus = desen.startsWith("Baykuş");
  const zemin = kedi ? "#7f3b2f" : baykus ? "#26304a" : "#e9dfc0";
  const kediCiz = (x: number, y: number, s: number, r: string, yon: number) => `<g transform="translate(${x} ${y}) scale(${s * yon} ${s})">
    <path fill="none" stroke="${r}" stroke-width="5" stroke-linecap="round" d="M13 44q18 2 13-16"/>
    <path fill="${r}" d="M-14 48q-4-30 6-36q-8-7-6-22l9 6q5-2 10 0l9-6q2 15-6 22q10 6 6 36z"/>
    <path stroke="#2a190d" stroke-width="1.4" fill="none" d="M-6 3q2-3 4 0M2 3q2-3 4 0M-2 8l2 2l2-2"/></g>`;
  const baykusCiz = (x: number, y: number, tuy: string) => `<g transform="translate(${x} ${y})">
    <path fill="${tuy}" d="M-15-16l7 4h16l7-4q4 14 2 26q-3 16-17 18q-14-2-17-18q-2-12 2-26z"/>
    <path fill="#ead9ad" d="M0 2q9 2 9 11q-1 9-9 11q-8-2-9-11q0-9 9-11z"/>
    <path fill="none" stroke="${tuy}" stroke-width="1.5" d="M-5 10l2.500 3l2.500-3l2.500 3l2.500-3M-5 16l2.500 3l2.500-3l2.500 3l2.500-3"/>
    <g fill="#f3e6c4"><circle cx="-6.500" cy="-4" r="6.500"/><circle cx="6.500" cy="-4" r="6.500"/></g>
    <g fill="#1c120a"><circle cx="-6" cy="-4" r="3"/><circle cx="6" cy="-4" r="3"/></g><path fill="#d6953c" d="M-3-1h6l-3 6z"/></g>`;
  let ic = "";
  if (kedi) {
    const adet = Math.floor(h / 62), renk = ["#e8d5a2", "#2b1c14", "#cf9450"];
    for (let i = 0; i < adet; i++) {
      const y = ((i + 0.5) * h) / adet - 18;
      ic += kediCiz(w / 2 - 2, y, 0.86, renk[i % 3], i % 2 ? -1 : 1) + `<path d="M7 ${y + 42}H${w - 7}" stroke="#d6b46a" stroke-width="2"/>`;
    }
  } else if (baykus) {
    const adet = Math.floor(h / 62), renk = ["#a9794a", "#8c8f96", "#c49a5a"];
    for (let i = 0; i < adet; i++) {
      const y = ((i + 0.5) * h) / adet - 4;
      ic += baykusCiz(w / 2, y, renk[i % 3]) + `<path d="M7 ${y + 28}H${w - 7}" stroke="#8a6038" stroke-width="3"/><circle cx="${i % 2 ? 12 : w - 12}" cy="${y - 23}" r="1.8" fill="#f0d596"/>`;
    }
  } else {
    ic = `<path d="M${w / 2} ${h - 12}C${w * 0.3} ${h * 0.7} ${w * 0.7} ${h * 0.4} ${w / 2} 22" stroke="#4d5b35" stroke-width="2.4" fill="none"/>`;
    const n = Math.round(h / 24);
    for (let i = 1; i < n; i++) {
      const y = 16 + (i * (h - 24)) / n, s = i % 2 ? 1 : -1, x = w / 2 + Math.sin((y / h) * 6.28) * -w * 0.06;
      ic += `<path fill="${i % 3 ? "#5f7043" : "#7f8c55"}" d="M${x} ${y + 10}q${s * 4}-19 ${s * 25}-17q${-s * 3} 18 ${-s * 25} 17"/>`;
    }
    ic += `<g transform="translate(${w / 2} 22)">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cy="-8" rx="4.6" ry="8" fill="#a8483a" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#dcb85f"/></g>`;
  }
  return `<rect x="5" y="7" width="${w}" height="${h}" rx="4" opacity=".3"/><rect width="${w}" height="${h}" rx="4" fill="${zemin}"/>
    <rect x="3.5" y="3.5" width="${w - 7}" height="${h - 7}" rx="2" fill="none" stroke="${kedi || baykus ? "#d6b46a" : "#8b7a4a"}" stroke-width="1.3"/>${ic}`;
}

function ayrac(metal: boolean, secim: string[], gorunum: Gorunum) {
  const boy = metal ? 15 : secim[0].startsWith("Büyük") ? 25 : 15;
  const k = metal ? 19 : gorunum === "olcu" ? 12 : 14;
  const ciz = (olcek: number) => (metal ? metalAyrac(secim[0], 5 * olcek, boy * olcek) : kartonAyrac(secim[1], 5 * olcek, boy * olcek));
  if (gorunum === "kullanim")
    return acikKitap() + `<g transform="translate(${metal ? 236 : 250} ${boy === 25 ? 72 : 84}) rotate(3)">${ciz(metal ? 14 : 11)}</g>`;
  const w = 5 * k, h = boy * k;
  if (gorunum === "olcu") {
    const x = 200 - w / 2, y = 184 - h / 2;
    return `<g transform="translate(${x} ${y})">${ciz(k)}</g>` + olcuCizgisi(x, y, w, h, 5, boy);
  }
  return `<g transform="rotate(${metal ? -7 : 7} 200 200) translate(${200 - w / 2 - (metal ? 16 : 0)} ${200 - h / 2 + (metal ? 8 : 0)})">${ciz(k)}</g>`;
}

/* ---------- Okuma ışıkları ---------- */

const GOVDE: Record<string, [acik: string, koyu: string]> = { "Siyah": ["#4a4541", "#1a1715"], "Beyaz": ["#f4efe3", "#b9ae9a"], "Pembe": ["#e2a7a4", "#a9625f"], "Mavi": ["#8aa3bd", "#46607c"] };

// Mandalın tutunduğu nokta (0,0); ışık sola-aşağı bakar.
function lamba(genis: boolean, renk: string, isik: string) {
  const id = "l" + ++sayac;
  const [acik, koyu] = GOVDE[renk];
  const boyun = genis ? "M0-26C6-120 74-190 4-208C-30-216-56-206-70-190" : "M0-22C2-84 38-124 4-142C-12-150-28-146-40-138";
  const [hx, hy, a, b] = genis ? [-88, -178, 62, 22] : [-52, -128, 34, 20];
  return `<defs><linearGradient id="${id}g"><stop offset="0" stop-color="${acik}"/><stop offset="1" stop-color="${koyu}"/></linearGradient>
      <linearGradient id="${id}i" x2="0" y2="1"><stop offset="0" stop-color="${isik}" stop-opacity=".85"/><stop offset="1" stop-color="${isik}" stop-opacity="0"/></linearGradient></defs>
    <g transform="translate(${hx} ${hy}) rotate(14)"><path d="M${-a * 0.8} ${b * 0.4}H${a * 0.8}L${a * 2.1} ${genis ? 220 : 150}H${-a * 2.1}z" fill="url(#${id}i)"/></g>
    <path d="${boyun}" fill="none" stroke="${koyu}" stroke-width="${genis ? 13 : 10}" stroke-linecap="round"/>
    <path d="${boyun}" fill="none" stroke="${acik}" stroke-width="${genis ? 13 : 10}" stroke-dasharray="2.5 4" stroke-opacity=".75"/>
    <g transform="translate(${hx} ${hy}) rotate(14)"><rect x="${-a}" y="${-b}" width="${a * 2}" height="${b * 1.5}" rx="${b * 0.7}" fill="url(#${id}g)"/>
      <rect x="${-a * 0.82}" y="${b * 0.22}" width="${a * 1.64}" height="${b * 0.42}" rx="4" fill="${isik}"/></g>
    <path d="M-17-30h34l6 34h-46z" fill="url(#${id}g)"/><circle cy="-10" r="5" fill="${koyu}" stroke="${acik}"/>
    <path d="M-23 4h20l-3 44q-8 6-14 0zM23 4h-20l3 44q8 6 14 0z" fill="url(#${id}g)" stroke="${koyu}"/>`;
}

function isikRengi(secim: string[]) {
  return secim[1] === "Beyaz Işık" ? "#eef3f5" : secim[1] === "Sarı Işık" ? "#ffd277" : "#fbe8bd";
}

function okumaIsigi(genis: boolean, secim: string[], gorunum: Gorunum) {
  const isik = isikRengi(secim);
  if (gorunum === "kullanim") {
    const id = "u" + ++sayac;
    return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${isik}" stop-opacity=".75"/><stop offset="1" stop-color="${isik}" stop-opacity="0"/></radialGradient></defs>
      <g transform="translate(0 28)">${acikKitap("#a8946a")}<ellipse cx="205" cy="230" rx="190" ry="140" fill="url(#${id})"/></g>
      <g transform="translate(318 ${genis ? 140 : 134}) scale(${genis ? 0.6 : 0.78})">${lamba(genis, secim[0], isik)}</g>`;
  }
  const s = genis ? 1.12 : 1.45;
  if (gorunum === "olcu")
    return `<g transform="translate(${genis ? 236 : 226} ${genis ? 282 : 270}) scale(${s * 0.9})">${lamba(genis, secim[0], isik)}</g>
      <g fill="#ead9ad" font-family="Alegreya, serif" font-size="19" font-weight="700" text-anchor="middle">
      <path d="M70 ${genis ? 70 : 72}V326M62 ${genis ? 70 : 72}h16M62 326h16M${genis ? 130 : 150} 352H270M${genis ? 130 : 150} 345v14M270 345v14" stroke="#ead9ad" stroke-width="1.5"/>
      <text x="54" y="200" transform="rotate(-90 54 200)">Boy ${genis ? 12 : 10} cm</text><text x="${genis ? 200 : 210}" y="380">En ${genis ? 5 : 4} cm</text></g>`;
  return `<g transform="translate(${genis ? 236 : 226} ${genis ? 308 : 290}) scale(${s})">${lamba(genis, secim[0], isik)}</g>`;
}

/* ---------- Dışa açılanlar ---------- */

export function cizim(urun: Urun, varyant: Varyant, gorunum: Gorunum = "on") {
  const s = varyant.secim;
  const baslik = `${urun.ad}, ${s.join(", ")}` + { on: "", kullanim: " (kullanım)", olcu: " (ölçüler)" }[gorunum];
  const cizimler: Record<string, () => string> = {
    "KD-KLF-01": () => kilif(false, s[0], s[1], gorunum),
    "KD-KLF-02": () => kilif(true, s[0], s[1], gorunum),
    "KD-AYR-01": () => ayrac(true, s, gorunum),
    "KD-AYR-02": () => ayrac(false, s, gorunum),
    "KD-ISK-01": () => okumaIsigi(false, s, gorunum),
    "KD-ISK-02": () => okumaIsigi(true, s, gorunum),
  };
  return svg(cizimler[urun.sku](), baslik, urun.kategori === "isik" ? "gece" : "parsomen");
}

// Ana sayfadaki kitaplık: tekrar üretilebilir rastgele kitap sırtları
export function kitaplik(en = 1600, sira = 3, yuk = 210) {
  let t = 7;
  const r = () => ((t = (t * 16807) % 2147483647) / 2147483647);
  const renk = ["#5b3319", "#6e2027", "#3d2a1a", "#7a5a2b", "#38402a", "#8a6a37", "#4b1d1d", "#2c3140", "#6a4524"];
  let s = "";
  for (let i = 0; i < sira; i++) {
    const taban = (i + 1) * yuk - 16;
    for (let x = 0; x < en; ) {
      const w = 18 + r() * 32, h = yuk * (0.58 + r() * 0.26), c = renk[Math.floor(r() * renk.length)];
      if (r() < 0.05) { x += w * 1.4; continue; }
      const y = taban - h, yaldiz = r() < 0.6;
      s += `<g><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(w - 1.5).toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${c}"/>
        <path d="M${(x + 3).toFixed(1)} ${(y + 4).toFixed(1)}v${(h - 6).toFixed(1)}" stroke="#fff" stroke-opacity=".1" stroke-width="3"/>
        <path d="M${x.toFixed(1)} ${(y + 18).toFixed(1)}h${(w - 1.5).toFixed(1)}m0 6h-${(w - 1.5).toFixed(1)}M${x.toFixed(1)} ${(taban - 24).toFixed(1)}h${(w - 1.5).toFixed(1)}" stroke="${yaldiz ? "#c9a65a" : "#120a05"}" stroke-opacity=".6" stroke-width="2" fill="none"/>
        ${yaldiz && w > 28 ? `<path d="M${(x + w / 2).toFixed(1)} ${(y + h * 0.38).toFixed(1)}l6 10l-6 10l-6-10z" fill="#c9a65a" fill-opacity=".6"/>` : ""}</g>`;
      x += w;
    }
    s += `<rect y="${taban}" width="${en}" height="16" fill="#3b2414"/><rect y="${taban}" width="${en}" height="3" fill="#6d4827"/><rect y="${taban + 16}" width="${en}" height="18" fill="#000" opacity=".45"/>`;
  }
  return `<svg viewBox="0 0 ${en} ${sira * yuk}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="${en}" height="${sira * yuk}" fill="#150d07"/>${s}</svg>`;
}

export function okumaMasasi() {
  return `<svg viewBox="0 0 400 390" aria-hidden="true"><g transform="translate(0 28)">${acikKitap("#d9c797")}</g>
    <g class="lamba" transform="translate(318 140) scale(.62)">${lamba(true, "Siyah", "var(--isik)")}</g></svg>`;
}

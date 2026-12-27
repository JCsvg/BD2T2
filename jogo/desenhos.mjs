// Ícones, capas e setas do jogo, desenhados em SVG.

const svg = (corpo, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true">${corpo}</svg>`;
const T = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
export const ICONE = {
  classico: svg(T("M4 10h16v10H4zM4 10l-.6-4 15.2-3 .7 3.800L4 10M8 5.200l3 3.400M13 4.200l3 3.400M8 14h8M8 17h5")),
  elenco: svg(T("M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.200 3.200 0 0 1 0 6.200M17.500 14.500c2.300.7 3.700 2.600 4 5.500")),
  sinopse: svg(T("M6 3h10l3 3v15H6zM16 3v3h3M9 10h7M9 13.500h7M9 17h4")),
  grafo: svg(T("M7 7l5 5 6-6M12 12l-5 6M12 12l7 5") + [[6, 6], [18.5, 5.5], [12, 12], [6, 18.5], [19, 17.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="currentColor"/>`).join("")),
  estat: svg(T("M5 20v-7M12 20V4M19 20v-11")),
  ajuda: svg(T("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.200a2.600 2.600 0 1 1 3.600 2.400c-.8.400-1.100 1-1.100 1.900M12 17h.01")),
  engrenagem: svg(T("M19.2 10.2L21.9 10.4L21.9 13.6L19.2 13.8L18.3 15.8L20.1 17.9L17.9 20.1L15.8 18.3L13.8 19.2L13.6 21.9L10.4 21.9L10.2 19.2L8.2 18.3L6.1 20.1L3.9 17.9L5.7 15.8L4.8 13.8L2.1 13.6L2.1 10.4L4.8 10.2L5.7 8.2L3.9 6.1L6.1 3.9L8.2 5.7L10.2 4.8L10.4 2.1L13.6 2.1L13.8 4.8L15.8 5.7L17.9 3.9L20.1 6.1L18.3 8.2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z")),
  tema: svg(T("M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z")),
  enviar: svg('<path fill="currentColor" d="M3 4l19 8-19 8 3.500-8z"/>'),
  ano: svg(T("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4")),
  pessoa: svg(T("M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.7-4.600 3.800-7 8-7s7.300 2.400 8 7")),
  direcao: svg(T("M3 8h12v9H3zM15 11l6-3v9l-6-3M6 8a2.500 2.500 0 1 1 3 0M7 17l-2 4M11 17l2 4")),
  genero: svg(T("M4 4h7l9 9-7 7-9-9zM8.500 8.500h.01")),
  caminho: svg(T("M5 19c0-8 14-4 14-12M5 19h.01M19 5h.01") + '<circle cx="5" cy="19" r="2.800" fill="currentColor"/><circle cx="19" cy="6" r="2.800" fill="currentColor"/>'),
  estrela: svg(T("M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z")),
};
export const chama = (n) => `<svg viewBox="0 0 36 40" aria-hidden="true"><path fill="${n ? "#e8641c" : "#77727f"}" d="M19 1c2 8 13 12 13 24a14 14 0 0 1-28 0c0-6 3-9 6-12 0 4 2 5 3 5 4-4 2-11 6-17z"/><path fill="${n ? "#ffc23d" : "#aaa5b0"}" d="M18 18c3 5 8 7 8 13a8 8 0 0 1-16 0c0-4 3-5 4-8 1 2 2 2 3 2 2-2 0-4 1-7z"/></svg><b>${n}</b>`;
const MOTIVO = {
  Action: "M12 2l2.5 6.5L21 6l-3 6 5 3-7 1 1 6-5-4-5 4 1-6-7-1 5-3-3-6 6.500 2.500z",
  Adventure: "M12 2a10 10 0 1 0 .1 0zM16 8l-2.500 5.500L8 16l2.500-5.500z",
  "Sci-Fi": "M12 6a6 6 0 1 0 .1 0zM3 17c-3-1 1-5 8-8s11-4 11-2-4 5-10 8-8 3-9 2z",
  Animation: "M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z",
  Children: "M12 3a6 7 0 1 0 .1 0zM12 17l-1.500 2h3zM12 19c-2 2 2 2 0 4",
  Comedy: "M3 5h18c0 9-4 15-9 15S3 14 3 5zM7 10h.01M17 10h.01M8 14c2 3 6 3 8 0",
  Crime: "M10 3a7 7 0 1 0 .1 0zM15 15l6 6",
  Drama: "M4 4h16c0 10-3 16-8 16S4 14 4 4zM8 10h.01M16 10h.01M8 16c2-3 6-3 8 0",
  Romance: "M12 20C5 15 3 12 3 8.500 3 4 9 2 12 7c3-5 9-3 9 1.500 0 3.500-2 6.500-9 11.500z",
  Horror: "M16 3a9 9 0 1 0 5 15A10 10 0 0 1 16 3z",
  Fantasy: "M3 7l5 5 4-8 4 8 5-5-2 12H5z",
  Thriller: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 9a3 3 0 1 0 .1 0z",
  Mystery: "M8 3a5 5 0 1 0 .1 0zM11.500 11.500L21 21M17 17l3-3",
  War: "M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6z",
  Musical: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  Western: "M2 15c3 3 17 3 20 0-2 0-3-1-4-2l-1.500-8-4.500 2-4.500-2L6 13c-1 1-2 2-4 2z",
};
MOTIVO["Film-Noir"] = MOTIVO.Crime;
// Capa própria de cada filme: cor pelo título, símbolo pelo primeiro gênero.
export function capa(f) {
  let h = 0;
  for (const c of f.title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const m = h % 360;
  const furos = [4, 16, 28, 40, 52].map((y) => `<rect x="2" y="${y + 2}" width="4" height="6" rx="1"/><rect x="58" y="${y + 2}" width="4" height="6" rx="1"/>`).join("");
  return `<svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="64" height="64" fill="hsl(${m} 45% 24%)"/><circle cx="${18 + (h >> 5) % 30}" cy="14" r="${22 + (h >> 9) % 14}" fill="hsl(${(m + 40) % 360} 60% 42%)" opacity=".6"/><g transform="translate(17 10) scale(1.25)" fill="none" stroke="#fff" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round" opacity=".9"><path d="${MOTIVO[f.genres[0]] || MOTIVO.Drama}"/></g><rect width="8" height="64" fill="#0009"/><rect x="56" width="8" height="64" fill="#0009"/><g fill="#eadfca" opacity=".75">${furos}</g></svg>`;
}
export const seta = (s) => `<svg class="seta" viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true"><path d="${s > 0 ? "M30 0 60 30H45v30H15V30H0z" : "M30 60 0 30h15V0h30v30h15z"}"/></svg>`;

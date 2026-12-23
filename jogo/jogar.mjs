import { diaLocal, sorteio, distancias, comparar } from "./cinedle.mjs";

export function cinedle(filmes) {
  const $ = (id) => document.getElementById(id);
  const hoje = new Date(),
    dia = diaLocal(hoje),
    alvoI = sorteio(filmes, dia),
    alvo = filmes[alvoI],
    numero = dia - 20453,
    dist = distancias(filmes, alvoI);
  const chave = "cinedle:v1";
  const novo = { dia, chutes: [], ganhos: 0, seq: 0, max: 0, ultimo: 0, hist: {} };
  let E = novo;
  try {
    E = { ...novo, ...JSON.parse(localStorage.getItem(chave)) };
  } catch {
    // progresso salvo ilegível: começa do zero
  }
  if (E.dia !== dia) Object.assign(E, { dia, chutes: [] });
  const salva = () => localStorage.setItem(chave, JSON.stringify(E));
  const acertou = () => E.chutes.includes(alvoI);
  const plural = (n) => n + (n > 1 ? " chutes" : " chute");
  const celula = (p, coluna) => {
    if (p.itens)
      return `<div>${p.itens.map((x) => (x.comum ? `<u>${x.nome}</u>` : x.nome)).join("<br>")}</div>`;
    if (coluna === 4)
      return `<b>${p.valor === Infinity ? "∞" : p.valor}</b><span>${p.valor === 1 ? "filme" : "filmes"}</span>`;
    const texto = coluna === 1 ? p.valor.toFixed(1).replace(".", ",") : p.valor;
    return `<b>${texto}</b>${p.seta ? `<span class="seta">${p.seta === "maior" ? "▲" : "▼"} ${p.seta}</span>` : ""}`;
  };
  const pistas = (i) => comparar(filmes[i], alvo, dist[i]);
  const emoji = () =>
    [...E.chutes]
      .reverse()
      .slice(-6)
      .map((i) => pistas(i).map((p) => ({ g: "🟩", a: "🟨", v: "🟥" })[p.k]).join(""))
      .join("\n");
  const inp = $("chute"),
    sug = $("sug"),
    painel = $("painel");
  let tempo;
  function relogio() {
    clearTimeout(tempo);
    const el = $("rel");
    if (!el) return;
    const meia = new Date(hoje);
    meia.setHours(24, 0, 0, 0);
    const falta = meia - Date.now();
    if (falta <= 0) return location.reload();
    el.textContent = new Date(falta).toISOString().slice(11, 19);
    tempo = setTimeout(relogio, 1000);
  }
  function desenha(anima) {
    $("grade").innerHTML = E.chutes.length
      ? ["Filme", "Ano", "Nota", "Gêneros", "Elenco", "Distância no grafo"]
          .map((t) => `<div class="cab">${t}</div>`)
          .join("") +
        E.chutes
          .map(
            (i, l) =>
              `<div style="display:contents" class="${anima && !l ? "novo" : ""}"><div class="q nome" style="--i:0">${filmes[i].title}</div>${pistas(i)
                .map(
                  (p, c) =>
                    `<div class="q ${p.k}" style="--i:${c + 1}" aria-label="${{ g: "igual", a: "perto", v: "diferente" }[p.k]}">${celula(p, c)}</div>`,
                )
                .join("")}</div>`,
          )
          .join("")
      : "";
    $("st").textContent = acertou()
      ? ""
      : E.chutes.length
        ? `${plural(E.chutes.length)}. Dica de ator no 4º, ano no 7º.`
        : `Filme #${numero}. O de ontem foi ${filmes[sorteio(filmes, dia - 1)].title}.`;
    inp.disabled = acertou();
    const fim = $("fim");
    if (!acertou()) return (fim.innerHTML = "");
    fim.innerHTML = `<div class="bilhete"><h2>${alvo.title}</h2><p>Acertou em ${plural(E.chutes.length)}.</p><pre aria-label="Resultado em quadrados">${emoji()}</pre><button id="comp">Copiar resultado</button><p class="info">Próximo filme em <span id="rel"></span></p></div>`;
    const comp = $("comp");
    comp.onclick = () =>
      navigator.clipboard
        .writeText(`Cinedle #${numero}: ${plural(E.chutes.length)}, sequência ${E.seq}\n${emoji()}`)
        .then(
          () => (comp.textContent = "Copiado"),
          () => (comp.textContent = "Selecione os quadrados e copie"),
        );
    relogio();
  }
  function chuta(i) {
    if (E.chutes.includes(i) || acertou()) return;
    E.chutes.unshift(i);
    if (i === alvoI) {
      E.ganhos++;
      E.seq = E.ultimo === dia - 1 ? E.seq + 1 : 1;
      E.max = Math.max(E.max, E.seq);
      E.ultimo = dia;
      E.hist[E.chutes.length] = (E.hist[E.chutes.length] || 0) + 1;
    }
    salva();
    inp.value = "";
    sug.innerHTML = painel.innerHTML = "";
    aberto = "";
    desenha(true);
  }
  let marcado = 0,
    res = [];
  const sugere = () => {
    sug.innerHTML = res
      .map(
        (i, k) =>
          `<li><button data-i="${i}" class="${k === marcado ? "ativo" : ""}">${filmes[i].title} (${filmes[i].year})</button></li>`,
      )
      .join("");
  };
  inp.oninput = () => {
    const v = inp.value.toLowerCase().trim();
    marcado = 0;
    res = v
      ? filmes
          .map((_, i) => i)
          .filter((i) => filmes[i].title.toLowerCase().includes(v) && !E.chutes.includes(i))
          .slice(0, 8)
      : [];
    sugere();
  };
  inp.onkeydown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const passo = e.key === "ArrowDown" ? 1 : -1;
      marcado = Math.max(0, Math.min(marcado + passo, res.length - 1));
      sugere();
      e.preventDefault();
    } else if (e.key === "Enter" && res.length) {
      chuta(res[marcado]);
      res = [];
    } else if (e.key === "Escape") sug.innerHTML = "";
  };
  sug.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) chuta(+b.dataset.i);
  };
  let aberto = "";
  const abre = (k, html) => {
    aberto = aberto === k ? "" : k;
    painel.innerHTML = aberto ? `<div class="bilhete">${html}</div>` : "";
  };
  $("bs").onclick = () =>
    abre(
      "s",
      `<div class="num"><div><b>${E.ganhos}</b><span>vitórias</span></div><div><b>${E.ultimo >= dia - 1 ? E.seq : 0}</b><span>sequência</span></div><div><b>${E.max}</b><span>melhor</span></div></div><p class="info">Vitórias por número de chutes: ${
        Object.entries(E.hist)
          .map(([k, v]) => `${plural(+k)}: ${v}`)
          .join(", ") || "nenhuma ainda"
      }</p>`,
    );
  $("bh").onclick = () =>
    abre(
      "h",
      "<p>Chute um filme. Cada coluna compara o seu chute com o secreto. Distância no grafo conta quantos filmes separam os dois, passando por atores em comum.</p>",
    );
  $("bd").onclick = () =>
    abre(
      "d",
      E.chutes.length < 4
        ? `<p>A primeira dica abre depois de 4 chutes. Faltam ${4 - E.chutes.length}.</p>`
        : `<p>No elenco: ${alvo.actors[0]}.</p>${E.chutes.length >= 7 ? `<p>Lançado em ${alvo.year}.</p>` : ""}`,
    );
  desenha();
}

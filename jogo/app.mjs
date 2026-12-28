import { indexar, caminho, desafio, afinidade, qtdFilmes } from "./grafo.mjs";
import { iniciar } from "./jogar.mjs";
import { GENERO } from "./cinedle.mjs";
const $ = (id) => document.getElementById(id);
const [filmes, traducao] = await Promise.all(
  ["./filmes.json", "./traducao.json"].map((url) => fetch(url).then((r) => r.json())),
);
const todos = indexar(filmes),
  atores = [...todos.keys()].sort(),
  fora = new Set();
function node(tag, txt) {
  const el = document.createElement(tag);
  el.textContent = txt;
  return el;
}
function btn(text, fn) {
  const b = node("button", text);
  b.onclick = fn;
  return b;
}
function svg(tag, attrs, txt = "") {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.textContent = txt;
  return el;
}
for (const n of atores) $("atores").append(new Option(n, n));
// Telas fora do jogo do dia. Qualquer outro endereço cai no Cinedle.
const extras = ["explorar", "jogo", "perfil"];
const jogo = iniciar(filmes, traducao, () => {
  rota();
  explore();
  play();
  cards();
  suggest();
});
// título, gênero e nota no idioma escolhido; em inglês ficam como vêm da base
const nome = (f) => jogo.nome(f);
const genero = (g) => (jogo.idioma() === "pt" && GENERO[g]) || g;
const nota = (n) => (jogo.idioma() === "pt" ? String(n).replace(".", ",") : n);
function rota() {
  // #cinedle era o endereço do jogo na versão anterior
  const id = location.hash.slice(1).replace("cinedle", "classico");
  const extra = extras.includes(id);
  if (extra) jogo.parar();
  else jogo.mostrar(id);
  $("app").hidden = extra;
  for (const nome of extras) $(nome).hidden = nome !== id;
  for (const a of document.querySelectorAll(".mais a"))
    a.ariaCurrent = a.hash === "#" + id ? "page" : null;
  scrollTo(0, 0);
}
window.addEventListener("hashchange", rota);
rota();
function draw(vertices) {
  const graph = $("graph"),
    width = Math.max(800, vertices.length * 164);
  graph.replaceChildren();
  graph.setAttribute("width", "100%");
  graph.style.minWidth = width + "px";
  graph.setAttribute("height", 250);
  const coords = vertices.map((_, i) => [
    (width * (i + 0.5)) / vertices.length,
    i % 2 === 0 ? 73 : 176,
  ]);
  const lines = coords.slice(1).map(() => svg("path", { class: "aresta" }));
  graph.append(...lines);
  const groups = vertices.map(({ name, film, open }, i) => {
    const g = svg("g", {
      tabindex: 0,
      role: "button",
      "aria-label": name,
      class: film ? "no filme" : "no",
    });
    g.append(
      svg("rect", { x: -77, y: -38, width: 154, height: 76, rx: 8 }),
    );
    const parts = name.match(/.{1,20}(?:\s|$)|.{1,20}/g).slice(0, 3);
    parts.forEach((s, j) =>
      g.append(
        svg(
          "text",
          {
            x: 0,
            y: 5 + (j - (parts.length - 1) / 2) * 16,
            "text-anchor": "middle",
          },
          s,
        ),
      ),
    );
    let moving = false,
      ox,
      oy;
    g.onpointerdown = (e) => {
      moving = false;
      ox = e.clientX;
      oy = e.clientY;
      g.setPointerCapture(e.pointerId);
    };
    g.onpointermove = (e) => {
      if (!g.hasPointerCapture(e.pointerId)) return;
      const bounds = graph.getBoundingClientRect();
      if (Math.abs(e.clientX - ox) + Math.abs(e.clientY - oy) > 4)
        moving = true;
      if (moving) {
        coords[i] = [
          Math.max(78, Math.min(bounds.width - 78, e.clientX - bounds.left)),
          Math.max(44, Math.min(208, e.clientY - bounds.top)),
        ];
        update();
      }
    };
    g.onclick = () => {
      if (!moving) open();
    };
    g.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    };
    graph.append(g);
    return g;
  });
  function update() {
    groups.forEach((g, i) =>
      g.setAttribute("transform", "translate(" + coords[i] + ")"),
    );
    lines.forEach((l, i) => {
      const [[x1, y1], [x2, y2]] = [coords[i], coords[i + 1]];
      l.setAttribute("d", `M${x1} ${y1}L${x2} ${y2}`);
    });
  }
  update();
}
function explore() {
  const ano = +$("timeline").value;
  $("year").textContent = ano;
  const rede = indexar(filmes, ano, fora);
  const a = $("a").value.trim(),
    b = $("b").value.trim();
  const path = caminho(rede, a, b);
  const titles = filmes.filter((f) => f.year <= ano && !fora.has(f.title));
  const details = $("detail");
  details.replaceChildren();
  function focus(name, film) {
    details.replaceChildren(node("h2", film ? nome(film) : name));
    if (film || ![a, b].includes(name))
      details.append(
        btn("Excluir da busca", () => {
          // a exclusão usa o título da base, que não muda com o idioma
          fora.add(film ? film.title : name);
          explore();
        }),
      );
    if (film)
      details.append(node("p", film.year + " · " + film.genres.map(genero).join(" / ")));
    else if (name !== a)
      details.append(
        btn("Usar como origem", () => {
          $("a").value = name;
          explore();
        }),
      );
    const links = film
      ? film.actors
          .filter((n) => !fora.has(n))
          .map((n) => btn(n, () => focus(n)))
      : titles
          .filter((f) => f.actors.includes(name))
          .map((f) => btn(nome(f), () => focus(f.title, f)));
    details.append(...links);
  }
  const rotulo = (x) => {
    const f = filmes.find((f) => f.title === x);
    return f ? nome(f) : x;
  };
  $("excluded").replaceChildren(
    ...Array.from(fora, (x) =>
      btn(rotulo(x) + " ×", () => {
        fora.delete(x);
        explore();
      }),
    ),
  );
  $("result").textContent = path.length
    ? qtdFilmes(path.length - 1) + " no menor caminho"
    : "Sem caminho. Confira os nomes, o ano e as exclusões.";
  draw(
    path.flatMap(({ ator, filme }) => [
      ...(filme
        ? [
            {
              name: nome(filme),
              film: filme,
              open: () => focus(filme.title, filme),
            },
          ]
        : []),
      { name: ator, open: () => focus(ator) },
    ]),
  );
  $("comparison").replaceChildren(
    ...[a, b].map((n) => {
      const list = titles
        .filter((f) => f.actors.includes(n))
        .sort((x, y) => x.year - y.year);
      const card = node("article", ""),
        genres = {};
      for (const f of list)
        for (const g of f.genres) genres[g] = (genres[g] || 0) + 1;
      card.append(
        node("h2", n),
        node(
          "p",
          qtdFilmes(list.length) +
            " · " +
            Object.keys(genres)
              .sort((x, y) => genres[y] - genres[x])
              .slice(0, 3)
              .map(genero)
              .join(", "),
        ),
      );
      const details = node("details", "");
      details.append(
        node("summary", "Notas por ano"),
        ...list.map((f) =>
          node(
            "p",
            f.year + " · " + nome(f) + " · " + (f.rating == null ? "sem nota" : nota(f.rating)),
          ),
        ),
      );
      card.append(details);
      return card;
    }),
  );
  $("common").textContent =
    "Em comum · " +
    (titles
      .filter((f) => f.actors.includes(a) && f.actors.includes(b))
      .map(nome)
      .join(", ") || "nenhum título");
  $("cypher").textContent =
    "MATCH (a:Actor {name:$a}), (b:Actor {name:$b})\nMATCH p=shortestPath((a)-[:ACTED_IN*]-(b))\nWHERE all(n IN nodes(p) WHERE (NOT n:Movie OR n.year <= $ano)\n AND NOT coalesce(n.title,n.name) IN $fora)\nRETURN p\n" +
    JSON.stringify({ a, b, ano, fora: [...fora] }, null, 2);
}
$("go").onclick = explore;
$("timeline").oninput = explore;
$("random").onclick = () => {
  const [a, b] = desafio(todos, Math.floor(Math.random() * 10000));
  $("a").value = a;
  $("b").value = b;
  fora.clear();
  $("timeline").value = 2016;
  explore();
};
explore();
const day = Math.floor(Date.now() / 86400000),
  [start, target] = desafio(todos, day);
const best = caminho(todos, start, target).length - 1;
let trail = [{ ator: start }];
function play() {
  $("tip").textContent = "";
  const last = trail.at(-1).ator;
  $("goal").textContent = start + " → " + target;
  $("trail").textContent = trail
    .map((e) => (e.filme ? nome(e.filme) + " → " : "") + e.ator)
    .join(" → ");
  const won = last === target;
  $("win").textContent = won
    ? "Conseguiu em " +
      (trail.length - 1) +
      " filmes. Mínimo possível: " +
      best +
      "."
    : "Escolha com quem continuar a partir de " + last + ".";
  $("moves").replaceChildren();
  if (!won)
    for (const p of todos.get(last))
      if (!trail.some((x) => x.ator === p.ator))
        $("moves").append(
          btn(nome(p.filme) + " → " + p.ator, () => {
            trail.push(p);
            play();
          }),
        );
  $("undo").disabled = trail.length === 1;
  $("hint").disabled = won;
}
$("undo").onclick = () => {
  trail.pop();
  play();
};
$("hint").onclick = () => {
  const next = caminho(todos, trail.at(-1).ator, target)[1];
  $("tip").textContent = trail.some((t) => t.ator === next.ator)
    ? "Volte uma etapa."
    : "Tente " + nome(next.filme) + " → " + next.ator;
};
$("restart").onclick = () => {
  trail = [{ ator: start }];
  play();
};
play();
const notes = new Map();
function suggest() {
  const ranked = afinidade(filmes, notes);
  $("progress").textContent = notes.size + " avaliações";
  $("suggestions").replaceChildren(
    ...(notes.size < 5
      ? [node("p", "Faltam " + (5 - notes.size) + " avaliações.")]
      : ranked.length
        ? ranked.map(({ f, razoes }) =>
            node("p", nome(f) + " · Em comum: " + razoes.map(genero).join(", ")),
          )
        : [
            node(
              "p",
              "Avalie positivamente algum título para receber sugestões.",
            ),
          ]),
  );
}
function cards() {
  const list = filmes
    .filter((f) => jogo.combina(f, $("search").value))
    .slice(0, 12);
  $("ratings").replaceChildren(
    ...list.map((f) => {
      const l = node("label", nome(f)),
        select = node("select", "");
      for (let n = 0; n <= 5; n++)
        select.add(
          new Option(n ? n + " ★" : "Nota", n, false, notes.get(f) === n),
        );
      select.onchange = () => {
        if (+select.value) notes.set(f, +select.value);
        else notes.delete(f);
        suggest();
      };
      l.append(select);
      return l;
    }),
  );
}
$("search").oninput = cards;
cards();
suggest();

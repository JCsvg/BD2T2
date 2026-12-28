import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CHAVE, CHAVE_ANTIGA, MODOS, preparar, titulo, normal, censura, dicas, elencoAberto, redeAberta, detalhe,
  migrar, carregar, estado, registrar, sequencia, partilha, chaveDe, idiomaDe, GENERO, PAIS,
} from "../jogo/cinedle.mjs";

const filmes = JSON.parse(readFileSync(new URL("../jogo/filmes.json", import.meta.url)));
const cinema = preparar(filmes),
  { F } = cinema;
const id = (nome) => F.findIndex((f) => f.title === nome);
const DIA = 20820;

test("a base traz os campos novos e não tem IMAX", () => {
  assert.equal(filmes.length, 650);
  for (const f of filmes) {
    assert.ok(f.plot && f.runtime > 0 && f.countries.length && Array.isArray(f.directors), f.title);
    assert.ok(!f.genres.includes("IMAX"), f.title);
    for (const nome of [...f.directors, ...f.countries]) assert.equal(nome, nome.trim());
    assert.equal(new Set(f.directors).size, f.directors.length, f.title);
  }
});

test("o Clássico sorteia como o jogo anterior", () => {
  const bons = filmes.map((_, i) => i).filter((i) => filmes[i].rating >= 3.8);
  for (let d = DIA; d < DIA + 400; d++)
    assert.equal(cinema.sorteio("classico", d), bons[((d * 2654435761) >>> 0) % bons.length]);
});

test("os 4 modos têm filme em 1500 dias, e o Grafo sempre com 5 vizinhos ou mais", () => {
  for (const modo of Object.keys(MODOS))
    for (let d = DIA; d < DIA + 1500; d++) {
      const i = cinema.sorteio(modo, d);
      assert.ok(F[i].rating >= 3.8, modo);
      if (modo === "grafo") assert.ok(cinema.vizinhos(i).length >= 5);
    }
});

test("título e busca tratam artigo, acento e palpite repetido", () => {
  assert.equal(titulo("Matrix, The"), "The Matrix");
  assert.equal(titulo("Amelie (Fabuleux destin d'Amélie Poulain, Le)"), "Amelie (Le Fabuleux destin d'Amélie Poulain)");
  assert.equal(normal("  Amélie: Ação! "), "amelie acao");
  const primeiro = cinema.sugerir("matrix")[0];
  assert.equal(F[primeiro].nome, "The Matrix");
  assert.ok(!cinema.sugerir("matrix", [primeiro]).includes(primeiro));
  assert.deepEqual(cinema.sugerir("   "), []);
});

test("Clássico: palpite certo fica todo verde, com 8 atributos", () => {
  const a = id("Inglourious Basterds");
  const p = cinema.compara(a, a);
  assert.equal(p.length, 8);
  assert.ok(p.every((x) => x.k === "ok"));
});

test("Clássico: perto, em parte e setas", () => {
  const p = cinema.compara(id("Fight Club"), id("Inglourious Basterds"));
  assert.equal(p[0].seta, 1); // o secreto é de 2009, o palpite de 1999
  assert.equal(p[0].k, "nao");
  assert.equal(p[1].k, "meio"); // 4,2 contra 4,1
  assert.equal(p[1].seta, -1);
  assert.equal(p[4].k, "meio"); // Brad Pitt nos dois
  assert.deepEqual(p[4].comuns, ["Brad Pitt"]);
  assert.equal(p[7].v, 1);
});

test("o grafo conta direção além do elenco", () => {
  // Christopher Nolan liga os dois sem nenhum ator em comum na amostra
  const a = id("Inception"),
    b = id("Memento");
  assert.equal(F[a].actors.filter((x) => F[b].actors.includes(x)).length, 0);
  assert.equal(cinema.largura(a).dist[b], 1);
  const passos = cinema.caminho(b, a);
  assert.deepEqual(passos[1], { pessoa: "Christopher Nolan" });
  assert.equal(passos.at(-1).filme, a);
});

test("Elenco: um nome no começo, mais um a cada erro, até o fim da lista", () => {
  const f = F[id("Inception")];
  assert.equal(elencoAberto(f, 0, false), 1);
  assert.equal(elencoAberto(f, 2, false), 3);
  assert.equal(elencoAberto(f, 9, false), f.actors.length);
  assert.equal(elencoAberto(f, 0, true), f.actors.length);
  const a = cinema.sorteio("elenco", DIA);
  assert.match(detalhe("elenco", cinema, a === 0 ? 1 : 0, a), /^\d{4}, (\d nomes? em comum|nenhum nome em comum)$/);
});

test("Sinopse: as palavras do título ficam cobertas", () => {
  const f = F[id("Matrix, The")];
  const partes = censura(f);
  assert.equal(partes.map((p) => p.texto).join(""), f.plot);
  for (const p of partes) if (normal(p.texto) === "matrix") assert.ok(p.escondido);
  let cobertas = 0;
  for (const filme of F)
    for (const p of censura(filme))
      if (p.escondido) {
        cobertas++;
        assert.ok(normal(filme.nome).split(" ").some((w) => normal(p.texto).startsWith(w) || w.startsWith(normal(p.texto))));
      }
  assert.ok(cobertas > 50);
});

test("Grafo: a rede abre alternando filme e nome, e o caminho esconde o final", () => {
  assert.deepEqual(redeAberta(6, 0, false), { filmes: 2, nomes: 0 });
  assert.deepEqual(redeAberta(6, 1, false), { filmes: 2, nomes: 1 });
  assert.deepEqual(redeAberta(6, 2, false), { filmes: 3, nomes: 1 });
  assert.deepEqual(redeAberta(6, 0, true), { filmes: 6, nomes: 6 });
  const a = id("Inception"),
    b = id("Memento");
  assert.equal(detalhe("grafo", cinema, b, a), "1 salto: Memento → ? → ?");
});

test("as dicas abrem no número de erros de cada modo", () => {
  const f = F[0];
  assert.deepEqual(dicas("classico", f).map((d) => d.em), [4, 7, 10]);
  assert.deepEqual(dicas("elenco", f).map((d) => d.em), [4, 5, 6]);
  assert.deepEqual(dicas("sinopse", f).map((d) => d.em), [3, 5, 7]);
  assert.deepEqual(dicas("grafo", f).map((d) => d.em), [8, 10]);
});

test("registrar conta vitória, sequência e não aceita palpite depois do acerto", () => {
  const E = { modos: {} };
  const e = estado(E, "elenco", DIA);
  assert.ok(registrar(e, 3, 7, DIA));
  assert.ok(!registrar(e, 3, 7, DIA));
  assert.ok(registrar(e, 7, 7, DIA));
  assert.ok(!registrar(e, 4, 7, DIA));
  assert.deepEqual([e.ganhos, e.seq, e.max, e.soma, e.hist[2]], [1, 1, 1, 2, 1]);
  const amanha = estado(E, "elenco", DIA + 1);
  assert.deepEqual(amanha.chutes, []);
  registrar(amanha, 9, 9, DIA + 1);
  assert.equal(sequencia(amanha, DIA + 1), 2);
  assert.equal(sequencia(amanha, DIA + 3), 0);
});

const armazem = (dados) => (chave) => (chave in dados ? dados[chave] : null);
const v1 = { dia: DIA - 1, chutes: [5, 2], ganhos: 4, seq: 3, max: 3, ultimo: DIA - 1, hist: { 2: 3, 5: 1 } };

test("migração: a sequência de quem já jogou continua", () => {
  const E = carregar(armazem({ [CHAVE_ANTIGA]: JSON.stringify(v1), "cinedle:tema": "light" }));
  assert.equal(E.tema, "light");
  const e = estado(E, "classico", DIA);
  assert.deepEqual([e.ganhos, e.seq, e.max, e.ultimo, e.soma], [4, 3, 3, DIA - 1, 11]);
  assert.deepEqual(e.chutes, []); // virou o dia
  assert.equal(sequencia(e, DIA), 3);
  registrar(e, 1, 1, DIA);
  assert.deepEqual([e.seq, e.max, e.ganhos], [4, 4, 5]);
});

test("migração: os palpites de hoje são mantidos", () => {
  const hoje = { ...v1, dia: DIA, ultimo: DIA };
  const e = estado(carregar(armazem({ [CHAVE_ANTIGA]: JSON.stringify(hoje) })), "classico", DIA);
  assert.deepEqual(e.chutes, [5, 2]);
  assert.equal(sequencia(e, DIA), 3);
});

test("migração: a chave nova vale mais que a antiga e dado ilegível não quebra", () => {
  const novo = { modos: { classico: { ...migrar(v1), seq: 9 } } };
  const E = carregar(armazem({ [CHAVE]: JSON.stringify(novo), [CHAVE_ANTIGA]: JSON.stringify(v1) }));
  assert.equal(E.modos.classico.seq, 9);
  assert.deepEqual(carregar(armazem({ [CHAVE]: "{", [CHAVE_ANTIGA]: "lixo" })), { modos: {} });
  assert.deepEqual(carregar(() => { throw new Error("sem armazenamento"); }), { modos: {} });
});

test("o texto para copiar tem o número, o modo e o endereço", () => {
  const e = estado({ modos: {} }, "classico", DIA);
  registrar(e, 1, 0, DIA);
  registrar(e, 0, 0, DIA);
  const t = partilha("classico", cinema, e, 0, 367, "https://exemplo/");
  assert.match(t, /^Cinedle #367, modo Clássico: acertei em 2 tentativas\n/);
  assert.equal(t.split("\n")[1], "🟩".repeat(8));
  assert.ok(t.endsWith("https://exemplo/"));
  assert.match(partilha("grafo", cinema, e, 0, 1, "x"), /\n🟥🟩\nx$/u);
});

/* tradução */

const traducao = JSON.parse(readFileSync(new URL("../jogo/traducao.json", import.meta.url)));
const pt = preparar(filmes, traducao, "pt"),
  en = preparar(filmes, traducao, "en");

test("todo filme tem título e sinopse em português", () => {
  assert.deepEqual(Object.keys(traducao), filmes.map(chaveDe));
  pt.F.forEach((f, i) => {
    const t = traducao[chaveDe(f)];
    assert.ok(f.nome.trim(), f.title);
    assert.ok(t.s?.trim() && t.s !== filmes[i].plot, f.title);
    assert.equal(f.plot, t.s);
    assert.ok(!`${f.nome}${t.s}`.includes("\u2014"), f.title);
    // o título original acompanha sempre que o da tela for outro
    assert.equal(f.original, f.nome === en.F[i].nome ? "" : en.F[i].nome);
  });
  assert.equal(pt.F[id("Shawshank Redemption, The")].nome, "Um Sonho de Liberdade");
  assert.equal(en.F[id("Shawshank Redemption, The")].nome, "The Shawshank Redemption");
});

test("em inglês, nome e sinopse ficam como na base", () => {
  en.F.forEach((f, i) => {
    assert.equal(f.nome, F[i].nome);
    assert.equal(f.plot, filmes[i].plot);
    assert.equal(f.original, "");
    assert.deepEqual(censura(f), censura(F[i]));
  });
});

test("a busca aceita o título em português e o original nos dois idiomas", () => {
  for (const c of [pt, en]) {
    const acha = (texto, title) => assert.ok(c.sugerir(texto).includes(id(title)), texto);
    acha("um sonho de liberdade", "Shawshank Redemption, The");
    acha("SHAWSHANK", "Shawshank Redemption, The");
    acha("poderoso chefao", "Godfather, The");
    acha("the godfather", "Godfather, The");
    acha("Câmara Secreta", "Harry Potter and the Chamber of Secrets");
    acha("fabuleux destin", "Amelie (Fabuleux destin d'Amélie Poulain, Le)");
    c.F.forEach((f, i) => assert.ok(c.sugerir(f.nome).includes(i), f.nome));
  }
});

test("a sinopse em português não entrega o título traduzido nem o original", () => {
  pt.F.forEach((f, i) => {
    const partes = censura(f);
    assert.equal(partes.map((p) => p.texto).join(""), f.plot);
    const visivel = ` ${normal(partes.map((p) => (p.escondido ? "#" : p.texto)).join(""))} `;
    for (const nome of [f.nome, en.F[i].breve])
      if (normal(nome).length > 2) assert.ok(!visivel.includes(` ${normal(nome)} `), `${nome}: ${visivel}`);
  });
  const escondidas = (title) => censura(pt.F[id(title)]).filter((p) => p.escondido).map((p) => normal(p.texto));
  assert.ok(escondidas("Matrix Reloaded, The").every((p) => ["matrix", "reloaded"].includes(p)));
  assert.ok(escondidas("Godfather, The").every((p) => ["poderoso", "chefao", "godfather"].includes(p)));
  assert.ok(escondidas("Avengers: Age of Ultron").includes("ultron"));
});

test("trocar de idioma não muda o filme do dia, as cores nem o progresso salvo", () => {
  for (const modo of Object.keys(MODOS))
    for (let d = DIA; d < DIA + 400; d++) assert.equal(pt.sorteio(modo, d), cinema.sorteio(modo, d));
  const salvo = { modos: { classico: { ...migrar(v1), dia: DIA, chutes: [5, 2] } } };
  const E = carregar(armazem({ [CHAVE]: JSON.stringify(salvo) }));
  assert.equal(idiomaDe(E), "pt"); // progresso anterior à tradução
  E.idioma = "en";
  const depois = carregar(armazem({ [CHAVE]: JSON.stringify(E) }));
  assert.equal(idiomaDe(depois), "en");
  assert.deepEqual(estado(depois, "classico", DIA).chutes, [5, 2]);
  assert.equal(depois.modos.classico.seq, 3);
  const cores = (c) => c.compara(5, 2).map((p) => p.k);
  assert.deepEqual(cores(pt), cores(cinema));
  assert.deepEqual(cores(en), cores(cinema));
});

test("país sem tradução não aparece na tela", () => {
  for (const f of filmes) {
    for (const p of f.countries) assert.ok(PAIS[p], p);
    for (const g of f.genres) assert.ok(GENERO[g], g);
  }
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  indexar,
  caminho,
  desafio,
  afinidade,
  qtdFilmes,
} from "../jogo/grafo.mjs";
const filmes = JSON.parse(
  readFileSync(new URL("../jogo/filmes.json", import.meta.url)),
);
const rede = indexar(filmes);
test("cada desafio anual tem entre três e seis filmes", () => {
  for (let i = 0; i < 366; i++) {
    const path = caminho(rede, ...desafio(rede, 20500 + i));
    assert.ok(path.length >= 4 && path.length <= 7);
  }
});
test("a remoção de um filme muda a rota", () => {
  const ab = ["Keanu Reeves", "Tom Hanks"];
  const p = caminho(rede, ...ab);
  const f = p[1].filme;
  assert.ok(
    !caminho(indexar(filmes, 2016, new Set([f.title])), ...ab).some(
      (x) => x.filme === f,
    ),
  );
});
test("recomendação não repete filme avaliado", () => {
  const m = new Map(filmes.slice(0, 5).map((f) => [f, 5]));
  const r = afinidade(filmes, m);
  assert.equal(r.length, 6);
  assert.ok(r.every((x) => !m.has(x.f) && x.razoes.length));
});
test("a contagem de filmes usa o singular só para um", () => {
  assert.equal(qtdFilmes(1), "1 filme");
  assert.equal(qtdFilmes(0), "0 filmes");
  assert.equal(qtdFilmes(2), "2 filmes");
});

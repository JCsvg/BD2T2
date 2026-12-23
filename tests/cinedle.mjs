import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sorteio, distancias, comparar } from "../jogo/cinedle.mjs";
const filmes = JSON.parse(
  readFileSync(new URL("../jogo/filmes.json", import.meta.url)),
);
const i = (t) => filmes.findIndex((f) => f.title === t);
test("o filme do dia tem nota 3,8 ou mais", () => {
  for (let d = 20000; d < 20366; d++)
    assert.ok(filmes[sorteio(filmes, d)].rating >= 3.8);
});
test("o chute certo fica todo verde", () => {
  const a = i("Inglourious Basterds");
  const d = distancias(filmes, a);
  assert.ok(comparar(filmes[a], filmes[a], d[a]).every((p) => p.k === "g"));
});
test("ator em comum vale um filme de distância e cor parcial", () => {
  const a = i("Inglourious Basterds"),
    c = i("Fight Club");
  const d = distancias(filmes, a)[c];
  const p = comparar(filmes[c], filmes[a], d);
  assert.equal(d, 1);
  assert.equal(p[3].k, "a");
  assert.equal(p[0].seta, "maior");
});

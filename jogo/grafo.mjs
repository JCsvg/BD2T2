export function indexar(filmes, ano = Infinity, fora = new Set()) {
  const rede = new Map();
  for (const f of filmes) {
    if (f.year > ano || fora.has(f.title)) continue;
    for (const ator of f.actors) {
      if (fora.has(ator)) continue;
      if (!rede.has(ator)) rede.set(ator, []);
      for (const colega of f.actors)
        if (ator !== colega && !fora.has(colega))
          rede.get(ator).push({ filme: f, ator: colega });
    }
  }
  return rede;
}
export function caminho(rede, a, b) {
  if (!rede.has(a) || !rede.has(b)) return [];
  const fila = [a],
    anterior = new Map([[a, null]]);
  for (const atual of fila) {
    if (atual === b) break;
    for (const passo of rede.get(atual)) {
      if (anterior.has(passo.ator)) continue;
      anterior.set(passo.ator, { ator: atual, filme: passo.filme });
      fila.push(passo.ator);
    }
  }
  if (!anterior.has(b)) return [];
  const passos = [];
  for (let nome = b; nome;) {
    const p = anterior.get(nome);
    passos.unshift({ ator: nome, filme: p?.filme });
    nome = p?.ator;
  }
  return passos;
}
export function desafio(rede, dia) {
  const atores = [...rede.keys()].filter((a) => rede.get(a).length >= 9).sort();
  for (let i = 0; i < atores.length; i++) {
    const a = atores[(dia + i) % atores.length],
      b = atores[(dia * 17 + i * 3) % atores.length],
      n = caminho(rede, a, b).length;
    if (n >= 4 && n <= 7) return [a, b];
  }
  return [];
}
export function afinidade(filmes, notas) {
  const pesos = new Map();
  for (const [f, nota] of notas)
    for (const x of [...f.genres, ...f.actors])
      pesos.set(x, (pesos.get(x) || 0) + nota - 3);
  return filmes
    .filter((f) => !notas.has(f))
    .map((f) => {
      const itens = [...f.genres, ...f.actors];
      const razoes = itens.filter((x) => pesos.get(x) > 0);
      const pontos = itens.reduce((n, x) => n + (pesos.get(x) || 0), 0);
      return { f, razoes, pontos };
    })
    .filter((c) => c.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos || b.f.rating - a.f.rating)
    .slice(0, 6);
}
export const qtdFilmes = (n) => `${n} ${n === 1 ? "filme" : "filmes"}`;

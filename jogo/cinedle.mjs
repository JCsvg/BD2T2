// Regras do Cinedle, sem DOM, para os testes rodarem no Node.
const DIA = 86400000;

export const diaLocal = (data) =>
  Math.floor((data - data.getTimezoneOffset() * 60000) / DIA);

export function sorteio(filmes, dia) {
  const bons = filmes.map((_, i) => i).filter((i) => filmes[i].rating >= 3.8);
  return bons[((dia * 2654435761) >>> 0) % bons.length];
}

// Quantos filmes separam cada título do secreto, passando por atores em comum.
export function distancias(filmes, alvo) {
  const atores = new Map();
  filmes.forEach((f, i) =>
    f.actors.forEach((a) => {
      if (!atores.has(a)) atores.set(a, []);
      atores.get(a).push(i);
    }),
  );
  const dist = Array(filmes.length).fill(Infinity);
  dist[alvo] = 0;
  for (let fila = [alvo], k = 1; fila.length; k++) {
    const prox = [];
    for (const i of fila)
      for (const a of filmes[i].actors)
        for (const j of atores.get(a))
          if (dist[j] === Infinity) {
            dist[j] = k;
            prox.push(j);
          }
    fila = prox;
  }
  return dist;
}

// k: g igual, a perto ou em parte, v diferente
export function comparar(chute, alvo, distancia) {
  const numero = (v, a, perto) => ({
    k: v === a ? "g" : Math.abs(v - a) <= perto ? "a" : "v",
    valor: v,
    seta: v === a ? "" : a > v ? "maior" : "menor",
  });
  const lista = (a, b) => {
    const comuns = a.filter((x) => b.includes(x));
    return {
      k:
        comuns.length === a.length && a.length === b.length
          ? "g"
          : comuns.length
            ? "a"
            : "v",
      itens: a.map((nome) => ({ nome, comum: b.includes(nome) })),
    };
  };
  const nota = (r) => +r.toFixed(1);
  return [
    numero(chute.year, alvo.year, 5),
    numero(nota(chute.rating), nota(alvo.rating), 0.25),
    lista(chute.genres, alvo.genres),
    lista(chute.actors, alvo.actors),
    {
      k: distancia === 0 ? "g" : distancia <= 2 ? "a" : "v",
      valor: distancia,
    },
  ];
}

// Regras do Cinedle, sem DOM, para os testes rodarem no Node.

export const INICIO = 20453;
export const CHAVE = "cinedle:v2";
export const CHAVE_ANTIGA = "cinedle:v1";

export const MODOS = {
  classico: { nome: "Clássico", lema: "Pistas por cor a cada tentativa", pergunta: "Adivinhe o filme de hoje" },
  elenco: { nome: "Elenco", lema: "Um nome do elenco a cada erro", pergunta: "Que filme reúne este elenco?" },
  sinopse: { nome: "Sinopse", lema: "Adivinhe pela história", lemaEn: "Adivinhe pela história, em inglês", pergunta: "Que filme tem esta sinopse?" },
  grafo: { nome: "Grafo", lema: "Siga as conexões do Neo4j", pergunta: "Que filme está no centro da rede?" },
};

export const GENERO = {
  Drama: "Drama", Action: "Ação", Thriller: "Suspense", Adventure: "Aventura", Comedy: "Comédia",
  "Sci-Fi": "Ficção científica", Crime: "Crime", Romance: "Romance", Fantasy: "Fantasia", Mystery: "Mistério",
  Horror: "Terror", War: "Guerra", Children: "Infantil", Animation: "Animação", Musical: "Musical",
  Western: "Faroeste", "Film-Noir": "Noir",
};
export const PAIS = {
  USA: "EUA", UK: "Reino Unido", Germany: "Alemanha", France: "França", Canada: "Canadá", Australia: "Austrália",
  Japan: "Japão", Spain: "Espanha", Italy: "Itália", "New Zealand": "Nova Zelândia", China: "China",
  "Hong Kong": "Hong Kong", Ireland: "Irlanda", India: "Índia", Mexico: "México", Brazil: "Brasil",
  Sweden: "Suécia", Switzerland: "Suíça", Denmark: "Dinamarca", "South Africa": "África do Sul",
  "Czech Republic": "Tchéquia", "South Korea": "Coreia do Sul", Austria: "Áustria", Belgium: "Bélgica",
  Netherlands: "Holanda", Argentina: "Argentina", Norway: "Noruega", Poland: "Polônia", Russia: "Rússia",
  Bahamas: "Bahamas", Hungary: "Hungria", Iceland: "Islândia", Malta: "Malta", Morocco: "Marrocos",
  Singapore: "Singapura", Taiwan: "Taiwan", "United Arab Emirates": "Emirados Árabes Unidos",
  "West Germany": "Alemanha Ocidental",
};

// "Matrix, The" vira "The Matrix"
const artigo = (s) => s.replace(/^(.*), (The|A|An|Le|La|Il|Les|El|Der|Die|Das)$/, "$2 $1");
export function titulo(t) {
  const [, base, , outro] = t.match(/^(.*?)( \((.*)\))?$/);
  return artigo(base) + (outro ? ` (${artigo(outro)})` : "");
}
// acentos e pontuação saem da busca
export const normal = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/ +/g, " ")
    .trim();

export const diaLocal = (data) =>
  Math.floor((data - data.getTimezoneOffset() * 60000) / 86400000);

const SAL = { elenco: 0x51ed, sinopse: 0x9a3f, grafo: 0x2c77 };

// português do Brasil é o padrão, o idioma do navegador não conta
export const idiomaDe = (E) => (E.idioma === "en" ? "en" : "pt");

// identifica o filme no arquivo de tradução
export const chaveDe = (f) => `${f.title}|${f.year}`;

// Monta o grafo filme, pessoa (ator ou diretor), filme sobre a amostra.
// A tradução só troca o que aparece na tela (nome e sinopse): a ordem, o sorteio e o
// progresso salvo dependem da posição do filme na base, igual nos dois idiomas.
export function preparar(filmes, traducao = {}, idioma = "en") {
  const F = filmes.map((f) => {
    const natural = titulo(f.title),
      t = traducao[chaveDe(f)],
      pt = idioma === "pt" && t ? t : null,
      nome = pt?.t ?? natural;
    return {
      ...f,
      nome,
      // sem o título entre parênteses, para células e nós
      breve: pt?.t ?? natural.replace(/ \([^()]*\)$/, ""),
      original: nome === natural ? "" : natural,
      plot: pt?.s ?? f.plot,
      idioma: pt ? "pt" : "en",
      // a busca aceita os dois títulos em qualquer idioma
      busca: [...new Set([nome, natural, t?.t ?? natural].map(normal))],
      gente: [...new Set([...f.actors, ...f.directors])],
    };
  });
  const porPessoa = new Map();
  F.forEach((f, i) =>
    f.gente.forEach((p) => {
      if (!porPessoa.has(p)) porPessoa.set(p, []);
      porPessoa.get(p).push(i);
    }),
  );
  const memo = new Map();
  function largura(alvo) {
    if (memo.has(alvo)) return memo.get(alvo);
    const dist = Array(F.length).fill(Infinity),
      de = Array(F.length).fill(null);
    dist[alvo] = 0;
    for (let fila = [alvo], k = 1; fila.length; k++) {
      const prox = [];
      for (const i of fila)
        for (const p of F[i].gente)
          for (const j of porPessoa.get(p))
            if (dist[j] === Infinity) {
              dist[j] = k;
              de[j] = { i, p };
              prox.push(j);
            }
      fila = prox;
    }
    const r = { dist, de };
    memo.set(alvo, r);
    return r;
  }
  function caminho(chute, alvo) {
    const { dist, de } = largura(alvo);
    if (dist[chute] === Infinity) return [];
    const passos = [{ filme: chute }];
    for (let i = chute; i !== alvo; i = de[i].i)
      passos.push({ pessoa: de[i].p }, { filme: de[i].i });
    return passos;
  }
  // Até 6 vizinhos a um filme de distância, um por pessoa, dos menos aos mais votados.
  function vizinhos(alvo) {
    const usados = new Set([alvo]),
      saida = [];
    const pessoas = F[alvo].gente.map((p) => ({
      p,
      outros: porPessoa.get(p).filter((i) => i !== alvo),
    }));
    for (let rodada = 0; saida.length < 6 && rodada < 6; rodada++)
      for (const { p, outros } of pessoas) {
        if (saida.length >= 6) break;
        const i = [...outros].reverse().find((x) => !usados.has(x));
        if (i === undefined) continue;
        usados.add(i);
        const papel =
          F[alvo].directors.includes(p) && F[i].directors.includes(p)
            ? "mesma direção"
            : F[alvo].actors.includes(p) && F[i].actors.includes(p)
              ? "ator em comum"
              : "nome em comum";
        saida.push({ i, p, papel });
      }
    return saida.sort((a, b) => b.i - a.i);
  }

  const bons = F.map((_, i) => i).filter((i) => F[i].rating >= 3.8);
  const ligados = bons.filter((i) => vizinhos(i).length >= 5);
  function sorteio(modo, dia) {
    // o Clássico mantém a conta do jogo anterior, para o filme do dia não mudar
    if (modo === "classico") return bons[((dia * 2654435761) >>> 0) % bons.length];
    const lista = modo === "grafo" ? ligados : bons;
    let h = Math.imul(dia ^ SAL[modo], 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    return lista[((h ^ (h >>> 13)) >>> 0) % lista.length];
  }

  // k: ok igual, meio perto ou em parte, nao diferente
  function compara(i, alvo) {
    const c = F[i],
      a = F[alvo];
    const num = (v, s, perto) => ({
      k: v === s ? "ok" : Math.abs(v - s) <= perto ? "meio" : "nao",
      v,
      seta: v === s ? 0 : s > v ? 1 : -1,
    });
    const lista = (x, y) => {
      const comuns = x.filter((n) => y.includes(n));
      return {
        k: comuns.length === x.length && x.length === y.length ? "ok" : comuns.length ? "meio" : "nao",
        itens: x,
        comuns,
      };
    };
    const d = largura(alvo).dist[i];
    const um = (n) => +n.toFixed(1);
    return [
      num(c.year, a.year, 5),
      num(um(c.rating), um(a.rating), 0.25),
      lista(c.genres, a.genres),
      lista(c.directors, a.directors),
      lista(c.actors, a.actors),
      lista(c.countries, a.countries),
      num(c.runtime, a.runtime, 10),
      { k: d === 0 ? "ok" : d <= 2 ? "meio" : "nao", v: d, grafo: true },
    ];
  }

  // começo do título primeiro, depois começo de palavra, depois qualquer trecho
  function sugerir(texto, fora = [], limite = 30) {
    const q = normal(texto);
    if (!q) return [];
    const nota = (nome) =>
      nome.startsWith(q) || nome.replace(/^(the|an?|os?|as?|uma?) /, "").startsWith(q)
        ? 0
        : nome.includes(" " + q)
          ? 1
          : nome.includes(q)
            ? 2
            : 9;
    const peso = (f) => Math.min(...f.busca.map(nota));
    return F.map((f, i) => [peso(f), i])
      .filter(([p, i]) => p < 9 && !fora.includes(i))
      .sort((a, b) => a[0] - b[0] || a[1] - b[1])
      .slice(0, limite)
      .map((x) => x[1]);
  }

  return { F, largura, caminho, vizinhos, sorteio, compara, sugerir };
}

// Palavras da sinopse que aparecem no título saem escondidas.
const VAZIAS = new Set(["the", "and", "of", "a", "an", "in", "on", "to", "for", "with", "from"]);
const VAZIAS_PT = new Set([...VAZIAS, "das", "dos", "nas", "nos", "uma", "uns", "umas", "com", "por", "para", "que", "sem", "aos"]);
const formasEn = (p) => [p, p.replace(/s$/, ""), p + "s"];
// plural e singular do português ("incrível" e "incríveis", "ladrão" e "ladrões")
const formasPt = (p) => [
  p,
  p.replace(/s$/, ""),
  p.replace(/es$/, ""),
  p.replace(/(oes|aes)$/, "ao"),
  p.replace(/eis$/, "el"),
  p.replace(/ais$/, "al"),
].filter((x) => x.length > 2);

export function censura(f) {
  const pt = f.idioma === "pt",
    formas = pt ? formasPt : formasEn,
    vazias = pt ? VAZIAS_PT : VAZIAS;
  // em português, vale o título traduzido e também o original
  const proibidas = new Set(
    (pt ? [f.nome, f.original] : [f.nome])
      .flatMap((nome) => normal(nome).split(" "))
      .filter((p) => p.length > 2 && !vazias.has(p))
      .flatMap((p) => (pt ? formas(p) : [p])),
  );
  return f.plot.split(/([A-Za-zÀ-ÿ0-9]+)/).map((texto, k) => {
    const n = k % 2 ? normal(texto) : "";
    const escondido = k % 2 === 1 && !(pt && vazias.has(n)) && formas(n).some((x) => proibidas.has(x));
    return { texto, escondido };
  });
}

// em: quantos erros abrem a dica
export function dicas(modo, f) {
  const genero = { nome: "Gêneros", icone: "genero", texto: f.genres.map((g) => GENERO[g] || g).join(", ") };
  const ano = { nome: "Ano", icone: "ano", texto: `Lançado em ${f.year}.` };
  const ator = { nome: "Um ator", icone: "pessoa", texto: `No elenco: ${f.actors[0]}.` };
  const direcao = {
    nome: "Direção",
    icone: "direcao",
    texto: `Direção de ${f.directors.join(" e ") || "nome ausente na base"}.`,
  };
  return {
    classico: [
      { em: 4, nome: "Sinopse", icone: "sinopse", sinopse: true },
      { em: 7, ...ator },
      { em: 10, ...direcao },
    ],
    elenco: [{ em: 4, ...ano }, { em: 5, ...direcao }, { em: 6, ...genero }],
    sinopse: [{ em: 3, ...genero }, { em: 5, ...ano }, { em: 7, ...ator }],
    grafo: [{ em: 8, ...genero }, { em: 10, ...ano }],
  }[modo];
}

export const elencoAberto = (f, erros, ganhou) =>
  ganhou ? f.actors.length : Math.min(f.actors.length, 1 + erros);

// cada erro abre, alternando, o nome de uma ligação e um filme vizinho
export const redeAberta = (total, erros, ganhou) => ({
  filmes: ganhou ? total : Math.min(total, 2 + Math.floor(erros / 2)),
  nomes: ganhou ? total : Math.ceil(erros / 2),
});

// linha de apoio embaixo de cada palpite nos modos Elenco, Sinopse e Grafo
export function detalhe(modo, cinema, i, alvo) {
  const { F } = cinema,
    f = F[i];
  if (i === alvo) return `${f.year}`;
  if (modo === "elenco") {
    const n = f.actors.filter((x) => F[alvo].actors.includes(x)).length;
    return `${f.year}, ${n ? `${n} ${n === 1 ? "nome" : "nomes"} em comum` : "nenhum nome em comum"}`;
  }
  if (modo === "sinopse") {
    const g = f.genres.filter((x) => F[alvo].genres.includes(x));
    return `${f.year}, ${g.length ? `gênero em comum: ${g.map((x) => GENERO[x] || x).join(", ")}` : "nenhum gênero em comum"}`;
  }
  const passos = cinema.caminho(i, alvo);
  if (!passos.length) return "sem caminho até o secreto";
  const saltos = (passos.length - 1) / 2;
  // os dois últimos passos (pessoa e filme secreto) ficam escondidos
  const vistos = passos.slice(0, -2).map((p) => p.pessoa ?? F[p.filme].nome);
  return `${saltos} ${saltos === 1 ? "salto" : "saltos"}: ${[...vistos, "?", "?"].join(" → ")}`;
}

/* progresso salvo */

const estadoNovo = (dia) => ({ dia, chutes: [], ganhos: 0, seq: 0, max: 0, ultimo: 0, hist: {}, soma: 0 });

// O jogo anterior tinha um modo só, o Clássico, na chave cinedle:v1.
export function migrar(antigo) {
  const e = { ...estadoNovo(antigo.dia ?? 0), ...antigo };
  e.soma = Object.entries(e.hist).reduce((soma, [n, vezes]) => soma + n * vezes, 0);
  return e;
}

export function carregar(ler) {
  const objeto = (chave) => {
    try {
      const valor = JSON.parse(ler(chave));
      return valor && typeof valor === "object" ? valor : null;
    } catch {
      return null; // sem armazenamento ou dado ilegível
    }
  };
  let E = objeto(CHAVE);
  if (!E) {
    E = { modos: {} };
    const antigo = objeto(CHAVE_ANTIGA);
    if (antigo) E.modos.classico = migrar(antigo);
    try {
      const tema = ler("cinedle:tema");
      if (tema === "light" || tema === "dark") E.tema = tema;
    } catch {
      // sem armazenamento
    }
  }
  E.modos ||= {};
  return E;
}

export function estado(E, modo, dia) {
  const e = (E.modos[modo] ||= estadoNovo(dia));
  if (e.dia !== dia) Object.assign(e, { dia, chutes: [] });
  return e;
}

export function registrar(e, chute, alvo, dia) {
  if (e.chutes.includes(alvo) || e.chutes.includes(chute)) return false;
  e.chutes.unshift(chute);
  if (chute === alvo) {
    e.ganhos++;
    e.seq = e.ultimo === dia - 1 ? e.seq + 1 : 1;
    e.max = Math.max(e.max, e.seq);
    e.ultimo = dia;
    e.hist[e.chutes.length] = (e.hist[e.chutes.length] || 0) + 1;
    e.soma += e.chutes.length;
  }
  return true;
}

export const sequencia = (e, dia) => (e.ultimo >= dia - 1 ? e.seq : 0);
export const vezes = (n) => `${n} ${n === 1 ? "tentativa" : "tentativas"}`;

export function partilha(modo, cinema, e, alvo, numero, site) {
  const n = e.chutes.length;
  const q = { ok: "🟩", meio: "🟨", nao: "🟥" };
  let grade;
  if (modo === "classico") {
    const linhas = e.chutes.slice(0, 5).map((i) => cinema.compara(i, alvo).map((p) => q[p.k]).join(""));
    grade = linhas.join("\n") + (n > 5 ? `\n+ ${n - 5}` : "");
  } else
    grade = [...e.chutes]
      .reverse()
      .slice(-20)
      .map((i) => (i === alvo ? q.ok : q.nao))
      .join("");
  return `Cinedle #${numero}, modo ${MODOS[modo].nome}: acertei ${n === 1 ? "de primeira" : `em ${n} tentativas`}\n${grade}\n${site}`;
}

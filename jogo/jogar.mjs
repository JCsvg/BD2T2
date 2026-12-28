// Telas do Cinedle. As regras ficam em cinedle.mjs.
import {
  CHAVE, INICIO, MODOS, GENERO, PAIS, preparar, diaLocal, normal, censura, dicas, elencoAberto, redeAberta,
  detalhe, carregar, estado, registrar, sequencia, vezes, partilha, chaveDe, idiomaDe,
} from "./cinedle.mjs";
import { ICONE, capa, chama, seta } from "./desenhos.mjs";

const SITE = "https://jcsvg.github.io/BD2T2/";
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const COLUNAS = ["Filme", "Ano", "Nota", "Gêneros", "Direção", "Elenco", "País", "Duração", "Grafo"];
const PALAVRA = { ok: "certo", meio: "perto ou em parte", nao: "errado" };

const AJUDA = {
  classico: "<p>Cada palpite compara oito atributos com o filme secreto. Verde é igual, laranja listrado é perto ou em parte, vermelho é diferente. A seta aponta para onde está o valor secreto.</p><p>Perto quer dizer até 5 anos, 0,25 de nota ou 10 minutos de duração. Em listas, o nome em comum aparece sublinhado.</p><p>Grafo conta os saltos, ou seja, quantos filmes separam o palpite do secreto passando por atores ou diretores em comum.</p>",
  elenco: "<p>Começa com um nome do elenco. Cada erro abre mais um, até quatro. Ano, direção e gêneros abrem depois.</p>",
  sinopse: "<p>A sinopse foi traduzida do inglês. As palavras do título ficam cobertas. Gêneros, ano e um ator abrem com os erros.</p>",
  grafo: "<p>O centro é o filme secreto. As bolas em volta são filmes que dividem um ator ou diretor com ele.</p><p>Cada erro revela o nome de uma ligação ou um filme vizinho. Cada palpite mostra o menor caminho até o secreto, com o final escondido.</p>",
};

const AJUDA_EN = {
  ...AJUDA,
  sinopse: AJUDA.sinopse.replace("foi traduzida do inglês", "vem da base, em inglês"),
};

const sinopseCoberta = (f) =>
  censura(f)
    .map((p) => (p.escondido ? `<mark aria-label="palavra escondida">${"x".repeat(p.texto.length)}</mark>` : esc(p.texto)))
    .join("");

const curto = (n) => {
  const p = n.split(" ");
  return p.length < 2 ? n : p[0][0] + ". " + p.slice(1).join(" ");
};

export function iniciar(filmes, traducao, aoTrocarIdioma) {
  const app = $("#app"),
    janela = $("#janela"),
    raiz = document.documentElement;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DIA = diaLocal(new Date());
  const E = carregar((chave) => localStorage.getItem(chave));
  let idioma = idiomaDe(E);
  let cinema, F, porChave;
  function monta() {
    cinema = preparar(filmes, traducao, idioma);
    F = cinema.F;
    porChave = new Map(F.map((f) => [chaveDe(f), f]));
  }
  monta();
  const salva = () => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(E));
    } catch {
      // segue sem salvar
    }
  };
  const venceu = (m) => estado(E, m, DIA).chutes.includes(cinema.sorteio(m, DIA));
  let relogio, atraso;
  const parar = () => {
    clearInterval(relogio);
    clearTimeout(atraso);
    if (janela.open) janela.close();
  };

  /* ---------- janelas ---------- */
  function abre(t, html) {
    janela.innerHTML = `<button type="button" class="fechar" style="top:8px;right:8px" aria-label="Fechar">x</button><h2>${t}</h2>${html}`;
    $(".fechar", janela).onclick = () => janela.close();
    if (!janela.open) janela.showModal();
  }
  janela.onclick = (ev) => {
    if (ev.target === janela) janela.close();
  };
  function copia(texto, botao) {
    const ok = () => (botao.textContent = "Copiado");
    const velho = () => {
      const t = document.createElement("textarea");
      t.value = texto;
      document.body.append(t);
      t.select();
      const deu = document.execCommand("copy");
      t.remove();
      if (deu) ok();
      else botao.textContent = "Selecione o texto";
    };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok, velho);
    else velho();
  }

  /* ---------- tema e ajustes ---------- */
  let forcado = new URLSearchParams(location.search).get("t");
  function aplica() {
    raiz.dataset.theme = forcado || E.tema || "dark";
    raiz.dataset.cores = E.cores || "";
  }
  function troca() {
    E.tema = raiz.dataset.theme === "dark" ? "light" : "dark";
    forcado = null;
    salva();
    aplica();
  }
  aplica();
  $("#b-tema").innerHTML = ICONE.tema;
  $("#b-tema").onclick = troca;
  $("#b-ajustes").innerHTML = ICONE.engrenagem;
  $("#b-ajustes").onclick = () => {
    abre("Ajustes", `<div class="opcoes"><button type="button" class="botao" id="o-tema">Tema claro ou escuro</button><button type="button" class="botao" id="o-cores" aria-pressed="${E.cores === "alt"}">Cores para daltonismo: ${E.cores === "alt" ? "ligadas" : "desligadas"}</button></div>`);
    $("#o-tema").onclick = troca;
    $("#o-cores").onclick = () => {
      E.cores = E.cores === "alt" ? "" : "alt";
      salva();
      aplica();
      janela.close();
    };
  };
  for (const el of document.querySelectorAll("[data-icone]")) el.innerHTML = ICONE[el.dataset.icone];

  /* ---------- idioma dos filmes ---------- */
  const seletor = [...document.querySelectorAll("[data-idioma]")];
  const marcaIdioma = () => seletor.forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === idioma));
  marcaIdioma();
  for (const b of seletor)
    b.onclick = () => {
      if (b.dataset.idioma === idioma) return;
      idioma = E.idioma = b.dataset.idioma;
      salva();
      marcaIdioma();
      monta();
      aoTrocarIdioma();
    };
  const lema = (m) => (idioma === "en" && MODOS[m].lemaEn) || MODOS[m].lema;
  const apoio = (f) => (f.original ? `<small class="original" lang="en">${esc(f.original)}</small>` : "");

  /* ---------- telas ---------- */
  const botaoModo = (m, extra = "") =>
    `<a class="modo" href="#${m}"><span class="medalha">${ICONE[m]}</span><span class="placa"><b>${MODOS[m].nome}</b><small>${extra || lema(m)}</small></span></a>`;
  const trilho = (atual) =>
    `<nav class="trilho" aria-label="Modos de jogo">${Object.keys(MODOS)
      .map(
        (m) =>
          `<a href="#${m}" title="${MODOS[m].nome}" ${m === atual ? 'aria-current="page"' : ""}><span class="medalha">${ICONE[m]}</span><span class="so-leitor">${MODOS[m].nome}${venceu(m) ? ", resolvido hoje" : ""}</span>${venceu(m) ? '<span class="visto"></span>' : ""}</a>`,
      )
      .join("")}</nav>`;

  function inicio() {
    app.innerHTML = `<p class="lema">Adivinhe o filme do dia</p><div class="modos">${Object.keys(MODOS)
      .map((m) => botaoModo(m, venceu(m) ? "Resolvido hoje" : ""))
      .join("")}</div>`;
  }

  function celula(p, c) {
    let corpo, fala;
    if (p.itens) {
      const mostra = c === 2 ? (x) => GENERO[x] || x : c === 3 ? (x) => x : c === 5 ? (x) => PAIS[x] || x : curto;
      const fica = p.itens.slice(0, 5);
      corpo = fica
        .map((x) => `<span class="${fica.length > 2 ? "mini" : ""}">${p.comuns.includes(x) && p.k !== "ok" ? `<u>${esc(mostra(x))}</u>` : esc(mostra(x))}</span>`)
        .join("");
      fala = p.itens.join(", ") + (p.comuns.length && p.k !== "ok" ? `. Em comum: ${p.comuns.join(", ")}` : "");
    } else if (p.grafo) {
      corpo = `<span class="grande">${p.v === Infinity ? "sem" : p.v}</span><span>${p.v === Infinity ? "caminho" : p.v === 1 ? "salto" : "saltos"}</span>`;
      fala = p.v === Infinity ? "sem caminho" : `${p.v} saltos no grafo`;
    } else {
      const texto = c === 1 ? p.v.toFixed(1).replace(".", ",") : c === 6 ? `${p.v} min` : p.v;
      corpo = `${p.seta ? seta(p.seta) : ""}<span class="${c === 6 ? "" : "grande"}">${texto}</span>`;
      fala = `${texto}${p.seta ? `, o secreto é ${p.seta > 0 ? "maior" : "menor"}` : ""}`;
    }
    return { corpo, fala: `${fala}: ${PALAVRA[p.k]}` };
  }
  function linha(i, alvo, anima) {
    const f = F[i];
    return `<tr class="${anima ? "gira" : ""}"><td><div class="cel capa" style="--i:0" title="${esc(f.original ? `${f.nome} (${f.original})` : f.nome)}">${capa(f)}<span>${esc(f.breve)}</span></div></td>${cinema
      .compara(i, alvo)
      .map((p, c) => {
        const { corpo, fala } = celula(p, c);
        return `<td><div class="cel ${p.k}" style="--i:${c + 1}" title="${esc(fala)}">${corpo}<span class="so-leitor">${esc(fala)}</span></div></td>`;
      })
      .join("")}</tr>`;
  }

  function tela(m) {
    const alvo = cinema.sorteio(m, DIA);
    const numero = DIA - INICIO;
    const ontem = cinema.sorteio(m, DIA - 1);
    app.innerHTML = `${trilho(m)}
      <div class="quadro barra" role="toolbar" aria-label="Ferramentas">
        <button id="b-estat" title="Estatísticas" aria-label="Estatísticas">${ICONE.estat}</button>
        <button id="b-seq" class="chama" title="Sequência de dias"></button>
        <button id="b-ajuda" title="Como jogar" aria-label="Como jogar">${ICONE.ajuda}</button>
      </div>
      <section class="quadro pergunta ${m === "grafo" ? "grafo" : m === "classico" ? "" : "larga"}">
        <h1>${MODOS[m].pergunta}</h1>
        <div id="corpo"></div>
        <div id="dicas"></div>
      </section>
      <form class="busca" id="busca" autocomplete="off">
        <input id="chute" type="text" role="combobox" aria-expanded="false" aria-controls="lista" aria-autocomplete="list" aria-label="Nome do filme" placeholder="${idioma === "en" ? "Digite o nome do filme (em inglês)" : "Digite o nome do filme"}">
        <button class="envia" aria-label="Enviar palpite"><span class="medalha">${ICONE.enviar}</span></button>
        <ul class="lista" id="lista" role="listbox" aria-label="Sugestões" hidden></ul>
      </form>
      <p class="so-leitor" id="anuncio" role="status"></p>
      <div id="palpites" class="${m === "classico" ? "rolo" : "tiras"}"></div>
      <div class="quadro legenda" id="legenda" hidden></div>
      <div id="fim" style="display:contents"></div>
      <p class="ontem">O filme de ontem foi <small>#${numero - 1}</small> <b>${esc(F[ontem].nome)}</b>${F[ontem].original ? ` <small lang="en">(${esc(F[ontem].original)})</small>` : ""}</p>`;
    let dicaAberta = -1;
    const e = estado(E, m, DIA);
    const erros = () => e.chutes.filter((i) => i !== alvo).length;

    function chamaAtual() {
      const b = $("#b-seq");
      b.innerHTML = chama(sequencia(e, DIA));
      b.setAttribute("aria-label", `Sequência: ${sequencia(e, DIA)} dias`);
    }
    function pintaDicas() {
      const ganhou = venceu(m),
        lista = dicas(m, F[alvo]);
      const aberta = lista[dicaAberta];
      $("#dicas").innerHTML = `<div class="dicas">${lista
        .map((d, k) => {
          const abreDica = ganhou || erros() >= d.em;
          return `<button type="button" class="dica" data-k="${k}" ${abreDica ? "" : "disabled"} aria-expanded="${abreDica && k === dicaAberta}"><span class="medalha">${ICONE[d.icone]}</span>${d.nome}${abreDica ? "" : `<br>em ${vezes(d.em - erros())}`}</button>`;
        })
        .join("")}</div>${aberta ? `<p class="dica-texto">${aberta.sinopse ? sinopseCoberta(F[alvo]) : esc(aberta.texto)}</p>` : ""}`;
      for (const b of document.querySelectorAll(".dica:not([disabled])"))
        b.onclick = () => {
          const k = +b.dataset.k;
          dicaAberta = dicaAberta === k ? -1 : k;
          pintaDicas();
          $(`.dica[data-k="${k}"]`).focus();
        };
    }
    function corpo() {
      const c = $("#corpo"),
        a = F[alvo],
        ganhou = venceu(m);
      if (m === "classico") {
        c.innerHTML = e.chutes.length ? "" : "<p>Digite qualquer filme para começar.</p>";
      } else if (m === "elenco") {
        const n = elencoAberto(a, erros(), ganhou);
        c.innerHTML = `<ul class="elenco">${a.actors
          .map((_, k) => {
            const nome = a.actors[a.actors.length - 1 - k];
            return k < n
              ? `<li>${ICONE.pessoa}${esc(nome)}</li>`
              : `<li class="fechado">${ICONE.pessoa}${k === n ? "abre no próximo erro" : "fechado"}</li>`;
          })
          .join("")}</ul>`;
      } else if (m === "sinopse") {
        c.innerHTML = `<p class="sinopse" lang="${a.idioma === "pt" ? "pt-BR" : "en"}">${ganhou ? esc(a.plot) : sinopseCoberta(a)}</p>`;
      } else teia(c, ganhou);
    }
    function teia(c, ganhou) {
      const aberto = c.querySelector("details")?.open;
      const v = cinema.vizinhos(alvo);
      const { filmes: quantos, nomes } = redeAberta(v.length, erros(), ganhou);
      const pos = [[50, 9], [81, 29], [81, 71], [50, 91], [19, 71], [19, 29]];
      const ordem = [5, 1, 3, 4, 2, 0];
      let linhas = "",
        nos = "";
      ordem.slice(0, v.length).slice(0, quantos).forEach((p, k) => {
        const { i, p: pessoa, papel } = v[k];
        const [x, y] = pos[p];
        linhas += `<line x1="50" y1="50" x2="${x}" y2="${y}"/>`;
        nos += `<div class="no" style="left:${x}%;top:${y}%">${esc(F[i].breve)}<small>${F[i].year}</small></div>`;
        const ab = k < nomes;
        nos += `<div class="aresta ${ab ? "" : "fechada"}" style="left:${50 + (x - 50) * 0.56}%;top:${50 + (y - 50) * 0.56}%">${ab ? `${esc(pessoa)}<span class="so-leitor">, ${papel}</span>` : papel}</div>`;
      });
      nos += `<div class="no centro ${ganhou ? "ok" : ""}" style="left:50%;top:50%">${ganhou ? esc(F[alvo].breve) : "?"}</div>`;
      const ultimo = e.chutes.find((i) => i !== alvo);
      c.innerHTML = `<div class="teia"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${linhas}</svg>${nos}</div>
        <details class="cypher" ${aberto ? "open" : ""}><summary>Ver a consulta Cypher desta rede</summary>
        <pre>MATCH (s:Movie {title: $secreto})&lt;-[:ACTED_IN|DIRECTED]-(p)
      -[:ACTED_IN|DIRECTED]-&gt;(v:Movie)
RETURN p.name, v.title

MATCH (a:Movie {title: ${ultimo === undefined ? "$palpite" : `${esc(JSON.stringify(F[ultimo].title))}, year: ${F[ultimo].year}`}}),
      (s:Movie {title: $secreto})
MATCH caminho = shortestPath((a)-[:ACTED_IN|DIRECTED*]-(s))
RETURN length(caminho) / 2 AS saltos</pre>
        <p>O jogo roda a mesma busca em largura no navegador, sobre uma amostra de ${F.length} filmes. No banco completo o caminho pode ser menor.</p></details>`;
    }
    function tira(i, anima) {
      const f = F[i],
        certo = i === alvo;
      return `<div class="tira ${certo ? "ok" : ""} ${anima ? "gira" : ""}">${capa(f)}<div><b>${esc(f.nome)}</b>${apoio(f)}<small>${esc(detalhe(m, cinema, i, alvo))}</small><span class="so-leitor">${certo ? "certo" : "errado"}</span></div></div>`;
    }
    function palpites(novo) {
      const c = $("#palpites");
      if (!e.chutes.length) c.innerHTML = "";
      else if (m === "classico")
        c.innerHTML = `<p class="arraste">Arraste a grade para o lado para ver as outras colunas</p><table class="grade"><thead><tr>${COLUNAS.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${e.chutes.map((i, k) => linha(i, alvo, novo && !k && !calmo)).join("")}</tbody></table>`;
      else c.innerHTML = e.chutes.map((i, k) => tira(i, novo && !k && !calmo)).join("");
    }
    function legenda() {
      const l = $("#legenda");
      l.hidden = m !== "classico" || !e.chutes.length || Boolean(E.semLegenda);
      if (l.hidden) return;
      const itens = [["ok", "Certo"], ["meio", "Perto ou em parte"], ["nao", "Errado"]];
      l.innerHTML = `<button type="button" class="fechar" aria-label="Fechar legenda">x</button><h2>Indicadores de cor</h2><ul>${itens.map(([k, n]) => `<li><i class="cel ${k}" style="min-height:30px;width:30px"></i>${n}</li>`).join("")}<li><i class="cel nao" style="min-height:30px;width:30px">${seta(1)}</i>Secreto maior</li><li><i class="cel nao" style="min-height:30px;width:30px">${seta(-1)}</i>Secreto menor</li></ul>`;
      $(".fechar", l).onclick = () => {
        E.semLegenda = true;
        salva();
        legenda();
      };
    }
    const textoPartilha = () => partilha(m, cinema, e, alvo, numero, SITE);
    function fim(espera) {
      const c = $("#fim");
      clearInterval(relogio);
      clearTimeout(atraso);
      $("#busca").hidden = venceu(m);
      if (!venceu(m)) {
        c.innerHTML = "";
        return;
      }
      const monta = () => {
        const n = e.chutes.length;
        const prox = Object.keys(MODOS).find((x) => x !== m && !venceu(x));
        c.innerHTML = `<section class="vitoria" id="vitoria" tabindex="-1">
          <h2>${n === 1 ? "De primeira!" : "Acertou!"}</h2>
          <div class="filme">${capa(F[alvo])}<div>Você acertou<b>${esc(F[alvo].nome)}</b>${apoio(F[alvo])}</div></div>
          <p>Número de tentativas: ${n}</p>
          <button type="button" class="botao" id="v-estat">Estatísticas</button>
          <p>Próximo filme em</p><p class="relogio" id="relogio">--:--:--</p>
          <p class="nota-fuso">Vira à meia-noite no seu fuso</p>
          ${prox ? `<p>Próximo modo:</p>${botaoModo(prox)}` : "<p>Os 4 modos de hoje estão resolvidos.</p>"}
          ${trilho(m)}
        </section>
        <section class="partilha"><pre id="texto">${esc(textoPartilha())}</pre><button type="button" id="copiar">Copiar</button><button type="button" id="partilhar">Compartilhar</button></section>`;
        $("#v-estat").onclick = estatisticas;
        $("#copiar").onclick = (ev) => copia(textoPartilha(), ev.target);
        $("#partilhar").onclick = (ev) => {
          if (navigator.share) navigator.share({ text: textoPartilha() }).catch(() => {});
          else copia(textoPartilha(), ev.target);
        };
        const tique = () => {
          const meia = new Date();
          meia.setHours(24, 0, 0, 0);
          if (diaLocal(new Date()) !== DIA) return location.reload();
          const s = Math.max(0, Math.round((meia - Date.now()) / 1000));
          $("#relogio").textContent = [s / 3600, (s / 60) % 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, "0")).join(":");
        };
        tique();
        relogio = setInterval(tique, 1000);
        if (espera) {
          $("#vitoria").focus({ preventScroll: true });
          $("#vitoria").scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" });
        }
      };
      if (espera && !calmo) atraso = setTimeout(monta, espera);
      else monta();
    }
    function chuta(i) {
      if (!registrar(e, i, alvo, DIA)) return;
      const ganhou = i === alvo;
      salva();
      $("#chute").value = "";
      fecha();
      corpo();
      pintaDicas();
      palpites(true);
      legenda();
      chamaAtual();
      if (ganhou) $(".trilho").outerHTML = trilho(m);
      fim(ganhou ? (m === "classico" ? 2700 : 700) : 0);
      $("#anuncio").textContent = `${F[i].nome}: ${ganhou ? "você acertou" : "não é esse"}. ${vezes(e.chutes.length)}.`;
      if (!ganhou) $("#chute").focus({ preventScroll: true });
    }

    /* busca com sugestões */
    const inp = $("#chute"),
      ul = $("#lista");
    let res = [],
      marcado = 0;
    function fecha() {
      res = [];
      ul.hidden = true;
      inp.setAttribute("aria-expanded", "false");
      inp.removeAttribute("aria-activedescendant");
    }
    function marca(k) {
      marcado = Math.max(0, Math.min(k, res.length - 1));
      [...ul.children].forEach((li, j) => li.setAttribute("aria-selected", j === marcado));
      inp.setAttribute("aria-activedescendant", "op" + marcado);
      ul.children[marcado]?.scrollIntoView({ block: "nearest" });
    }
    function sugere() {
      if (!inp.value.trim()) return fecha();
      res = cinema.sugerir(inp.value, e.chutes);
      ul.hidden = false;
      inp.setAttribute("aria-expanded", "true");
      ul.innerHTML = res.length
        ? res.map((i, k) => `<li id="op${k}" role="option" data-i="${i}">${capa(F[i])}<div><b>${esc(F[i].nome)}</b><small>${F[i].year}${F[i].original ? ` · ${esc(F[i].original)}` : ""}</small></div></li>`).join("")
        : '<li class="nada">Nenhum filme com esse nome</li>';
      if (res.length) marca(0);
    }
    inp.oninput = sugere;
    inp.onkeydown = (ev) => {
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        if (res.length) marca(marcado + (ev.key === "ArrowDown" ? 1 : -1));
      } else if (ev.key === "Escape") fecha();
    };
    inp.onblur = () =>
      setTimeout(() => {
        if (document.activeElement !== inp) fecha();
      }, 150);
    ul.onpointerdown = (ev) => ev.preventDefault();
    ul.onclick = (ev) => {
      const li = ev.target.closest("li[data-i]");
      if (li) chuta(+li.dataset.i);
    };
    $("#busca").onsubmit = (ev) => {
      ev.preventDefault();
      if (res.length) chuta(res[marcado]);
      else inp.focus();
    };

    function estatisticas() {
      const media = e.ganhos ? (e.soma / e.ganhos).toFixed(1).replace(".", ",") : "0";
      const faixas = {};
      for (const [k, v] of Object.entries(e.hist)) {
        const faixa = +k >= 10 ? "10+" : k;
        faixas[faixa] = (faixas[faixa] || 0) + v;
      }
      const maior = Math.max(1, ...Object.values(faixas));
      abre(`Estatísticas, ${MODOS[m].nome}`, `<div class="numeros"><div><b>${e.ganhos}</b><span>vitórias</span></div><div><b>${sequencia(e, DIA)}</b><span>sequência</span></div><div><b>${e.max}</b><span>melhor</span></div><div><b>${media}</b><span>média de tentativas</span></div></div><div class="hist">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((k) => `<span>${k}</span><i style="width:${((faixas[k] || 0) / maior) * 100}%">${faixas[k] || 0}</i>`).join("")}</div>`);
    }
    $("#b-estat").onclick = estatisticas;
    $("#b-seq").onclick = () => abre("Sequência", `<p>${sequencia(e, DIA)} dia(s) seguidos no modo ${MODOS[m].nome}. Melhor marca: ${e.max}.</p>`);
    $("#b-ajuda").onclick = () => abre("Como jogar", (idioma === "en" ? AJUDA_EN : AJUDA)[m]);

    chamaAtual();
    corpo();
    pintaDicas();
    palpites(false);
    legenda();
    fim(0);
  }

  return {
    parar,
    idioma: () => idioma,
    // título na tela, para as outras telas do catálogo
    nome: (f) => porChave.get(chaveDe(f)).nome,
    combina(f, texto) {
      const q = normal(texto);
      return porChave.get(chaveDe(f)).busca.some((b) => b.includes(q));
    },
    mostrar(m) {
      parar();
      if (MODOS[m]) tela(m);
      else inicio();
      salva();
    },
  };
}

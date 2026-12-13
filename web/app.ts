type Movie = {
  titulo: string;
  ano: number | null;
  nota: number | null;
  votos: number;
  elenco: string[];
  generos: string[];
};
const form = document.querySelector("form")!;
const genre = document.querySelector("select")!;
const grid = document.querySelector("section")!;
const info = document.querySelector("span")!;
const prev = document.getElementById("prev") as HTMLButtonElement;
const nextPage = document.getElementById("next") as HTMLButtonElement;
const [titleField, yearField] = Array.from(document.querySelectorAll("input"));
let page = 1;
let params = new URLSearchParams();
let revision = 0;
async function load() {
  const current = ++revision;
  prev.disabled = nextPage.disabled = true;
  grid.replaceChildren();
  info.textContent = "Consultando filmes...";
  params.set("pagina", String(page));
  try {
    const response = await fetch("/api/filmes?" + params);
    if (!response.ok) throw new Error();
    const data: { total: number; itens: Movie[] } = await response.json();
    if (current !== revision) return;
    info.textContent = data.total
      ? data.total.toLocaleString("pt-BR") +
        " filmes · Página " +
        page +
        " de " +
        Math.ceil(data.total / 9)
      : "Nenhum filme encontrado";
    prev.disabled = page === 1;
    nextPage.disabled = page * 9 >= data.total;
    for (const film of data.itens) {
      const card = document.createElement("article");
      for (const [tag, text] of [
        [
          "b",
          String(film.ano ?? "Ano desconhecido") +
            "   ·   " +
            (film.nota === null
              ? "Sem avaliações"
              : "★ " + film.nota.toFixed(1) + " / 5 (" + film.votos + ")"),
        ],
        ["h2", film.titulo],
        ["small", film.generos.join(" · ")],
        ["p", film.elenco.join(", ")],
      ]) {
        const field = document.createElement(tag);
        field.textContent = text;
        card.append(field);
      }
      grid.append(card);
    }
  } catch {
    if (current === revision)
      info.textContent = "Erro na consulta. Tente novamente.";
  }
}
form.onsubmit = (event) => {
  event.preventDefault();
  params = new URLSearchParams({
    titulo: titleField.value,
    genero: genre.value,
  });
  if (yearField.value) params.set("ano", yearField.value);
  page = 1;
  load();
};
prev.onclick = () => {
  page--;
  load();
};
nextPage.onclick = () => {
  page++;
  load();
};
fetch("/api/generos")
  .then((r) => r.json())
  .then((names: string[]) =>
    names.forEach((name) => genre.add(new Option(name, name))),
  )
  .catch(() => (genre.options[0].text = "Gêneros indisponíveis"));
load();

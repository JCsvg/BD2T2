// Uso: node src/prints/prints.mjs a b c d10 ...   (prefixos dos arquivos em src/consultas)
//      node src/prints/prints.mjs github      (print do repositório do exemplo)
import fs from 'fs'; import path from 'path'; import {execFileSync} from 'child_process';
import {abrir, entrar, foto, sleep} from './lib.mjs';
const raiz = path.resolve(import.meta.dirname, '../..');
const dirConsultas = path.join(raiz, 'src/consultas'), dirFiguras = path.join(raiz, 'latex/figuras');
fs.mkdirSync(dirFiguras, {recursive: true});
const args = process.argv.slice(2);
const b = await abrir();
if (args.includes('github')) {
  await b.medidas(1300, 800); await sleep(500);
  await b.send('Page.navigate', {url: 'https://github.com/neo4j-graph-examples/recommendations'});
  for (let i = 0; i < 40; i++) { await sleep(1000); if (await b.ev(`document.body.innerText.includes('relate.project-install.json') && document.body.innerText.includes('Cleanup')`)) break; }
  await sleep(3000);
  await b.shot('/tmp/github.png');
  execFileSync('magick', ['/tmp/github.png', '-crop', '2600x1460+0+136', '+repage', path.join(dirFiguras, 'repositorio.png')]);
} else {
  await entrar(b);
  const arquivos = fs.readdirSync(dirConsultas).filter(f => f.endsWith('.cypher') && args.some(a => f.startsWith(a))).sort();
  for (const f of arquivos) {
    const [primeira, ...resto] = fs.readFileSync(path.join(dirConsultas, f), 'utf8').split('\n');
    const vista = primeira.replace('//:', '').trim();
    const consulta = resto.join('\n').trim().replace(/;$/, '');
    console.log(f, vista);
    await foto(b, consulta, vista, path.join(dirFiguras, f.replace('.cypher', '.png')));
  }
}
b.fim(); process.exit(0);

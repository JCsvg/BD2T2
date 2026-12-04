// Controla o Neo4j Browser (Chromium sem janela, tema escuro) e recorta os prints.
import fs from 'fs'; import os from 'os'; import path from 'path';
import {spawn, execFileSync} from 'child_process';
export const sleep = ms => new Promise(r => setTimeout(r, ms));

export async function abrir(w = 1100, h = 800) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'prints-'));
  const c = spawn('chromium', ['--headless=new', '--remote-debugging-port=9334',
    `--user-data-dir=${perfil}`, '--hide-scrollbars', 'about:blank'], {stdio: 'ignore'});
  let t;
  for (let i = 0; i < 60 && !t; i++) {
    try { t = (await (await fetch('http://127.0.0.1:9334/json')).json()).find(x => x.type === 'page'); } catch {}
    if (!t) await sleep(500);
  }
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const p = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); p[m.id]?.(m); };
  const send = (method, params = {}) => new Promise(r => { p[++id] = r; ws.send(JSON.stringify({id, method, params})); });
  const ev = async x => (await send('Runtime.evaluate', {expression: x, returnByValue: true, awaitPromise: true})).result?.result?.value;
  const medidas = (w, h) => send('Emulation.setDeviceMetricsOverride', {width: w, height: h, deviceScaleFactor: 2, mobile: false});
  await medidas(w, h);
  await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-color-scheme', value: 'dark'}]});
  const key = async (k, code, vk, mod = 0) => {
    for (const type of ['keyDown', 'keyUp'])
      await send('Input.dispatchKeyEvent', {type, key: k, code, windowsVirtualKeyCode: vk, modifiers: mod,
        ...(k === 'Enter' && type === 'keyDown' && !mod ? {text: '\r'} : {})});
  };
  const shot = async n => fs.writeFileSync(n, Buffer.from((await send('Page.captureScreenshot')).result.data, 'base64'));
  const click = t => ev(`(()=>{const b=[...document.querySelectorAll('button,[role=tab]')].find(b=>b.innerText.trim()===${JSON.stringify(t)}&&b.getBoundingClientRect().width>0);b?.click();return !!b})()`);
  const clickLabel = t => ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')===${JSON.stringify(t)}&&b.getBoundingClientRect().width>0);b?.click();return !!b})()`);
  return {send, ev, key, shot, click, clickLabel, medidas, fim: () => { ws.close(); c.kill(); try { fs.rmSync(perfil, {recursive: true, force: true, maxRetries: 5}); } catch {} }};
}

export async function entrar(b) {
  await b.send('Page.navigate', {url: 'http://localhost:7474/browser/'});
  for (let tentativa = 0; tentativa < 4; tentativa++) {
    for (let i = 0; i < 60; i++) { await sleep(500); if (await b.ev(`!!document.querySelector('input[type=password]')`)) break; }
    await sleep(1500);
    await b.ev(`(()=>{const e=document.querySelector('input[type=password]');if(e){e.focus();e.click()}})()`);
    await b.key('a', 'KeyA', 65, 2);
    await b.send('Input.insertText', {text: 'bd2t2-senha-local'});
    await sleep(300);
    await b.click('Connect');
    for (let i = 0; i < 30; i++) {
      await sleep(500);
      if (await b.ev(`!!document.querySelector('[data-testid=connection-status-indicator-success]')`)) break;
    }
    if (await b.ev(`!!document.querySelector('[data-testid=connection-status-indicator-success]')`)) break;
  }
  await sleep(2000);
  await b.click('Dismiss'); await sleep(800);
  if (!(await b.click('Create new query'))) await b.clickLabel('Add new tab');
  await sleep(2500);
}

const vis = `s=>[...document.querySelectorAll(s)].find(e=>e.getBoundingClientRect().width>0)`;
const rect = async (b, s) => JSON.parse(await b.ev(`(()=>{const e=(${vis})('${s}');if(!e)return 'null';const r=e.getBoundingClientRect();return JSON.stringify([r.x,r.y,r.width,r.height])})()`));
const assinatura = b => b.ev(`(()=>{const e=(${vis})('[data-testid=results-panel-content]');return e?e.innerHTML.length+':'+e.innerText.length:''})()`);

// Digita a consulta no editor, roda, espera o resultado novo e grava o recorte (editor + resultado).
export async function foto(b, consulta, vista, saida) {
  const larg = vista === 'plano' ? 1560 : 1100;
  await b.medidas(larg, vista === 'grafo' ? 800 : 1200);
  await sleep(800);
  const antes = await assinatura(b);
  await b.ev(`(${vis})('.cm-content').focus()`);
  await b.key('a', 'KeyA', 65, 2); await b.key('Backspace', 'Backspace', 8);
  await b.send('Input.insertText', {text: consulta}); await sleep(700);
  await b.key('Escape', 'Escape', 27); await b.key('Enter', 'Enter', 13, 2);
  for (let i = 0; i < 40; i++) { await sleep(500); if (i > 1 && (await assinatura(b)) !== antes) break; }
  await sleep(vista === 'grafo' ? 3000 : 1500);
  await b.click('OK, got it');
  if (vista === 'grafo') await b.click('Graph');
  if (vista === 'tabela') await b.click('Table');
  await sleep(800);
  if (vista === 'grafo') {
    for (let i = 0; i < 3 && await b.ev(`document.body.innerText.includes('Results overview')`); i++) {
      await b.clickLabel('Toggle graph details panel'); await sleep(1000);
    }
    await b.clickLabel('Zoom to fit'); await sleep(2500);
  }
  const vazio = await b.ev(`(()=>{const e=(${vis})('[data-testid=results-panel-content]');return !!e&&/No records returned/.test(e.innerText)})()`);
  if (vazio) { await b.medidas(larg, 430); await sleep(1000); }
  await b.ev(`document.activeElement.blur()`);
  await b.send('Input.dispatchMouseEvent', {type: 'mouseMoved', x: 5, y: 600}); await sleep(600);
  const cm = await rect(b, '.cm-content'), rp = await rect(b, '[data-testid=results-panel-content]');
  const fundo = (vista === 'grafo' || vazio) ? rp[1] + rp[3] : await b.ev(`(()=>{const rp=(${vis})('[data-testid=results-panel-content]');let m=0;
    for(const e of rp.querySelectorAll('*')){if(e.children.length===0&&e.innerText&&e.innerText.trim()){const r=e.getBoundingClientRect();if(r.width>0&&r.bottom>m)m=r.bottom}}return m+16})()`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'foto-'));
  await b.shot(`${tmp}/full.png`);
  const cut = (x, y, w, h, o) => execFileSync('magick', [`${tmp}/full.png`, '-crop', `${Math.round(w*2)}x${Math.round(h*2)}+${Math.round(x*2)}+${Math.round(y*2)}`, '+repage', o]);
  // a faixa do editor para antes do painel de resultados, senao a barra da tabela sai duplicada
  cut(rp[0], cm[1] - 14, rp[2], Math.min(cm[3] + 28, rp[1] - cm[1] + 14), `${tmp}/ed.png`);
  cut(rp[0], rp[1], rp[2], Math.min(fundo, rp[1] + rp[3]) - rp[1], `${tmp}/res.png`);
  execFileSync('magick', [`${tmp}/ed.png`, `${tmp}/res.png`, '-append', saida]);
  fs.rmSync(tmp, {recursive: true, force: true});
}

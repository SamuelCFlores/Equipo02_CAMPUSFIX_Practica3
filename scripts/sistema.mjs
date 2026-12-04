// (base tomada de capturas_sprint.mjs de la Práctica 4)
// Pruebas de sistema y de usabilidad de la Práctica 5 en Chrome sin ventana (CDP).
//   node scripts/sistema.mjs [url-base=http://localhost:5179/] [salida=docs/p5/evidencias] [etiqueta]
// Escribe <salida>/sistema-<etiqueta>.json con el resultado de cada caso y una captura por caso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// NAVEGADOR permite usar otro navegador Chromium (Microsoft Edge) para la prueba de compatibilidad.
const CHROME = process.env.NAVEGADOR || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = process.env.NAVEGADOR ? 9347 : 9346; // un puerto por navegador para no reutilizar una instancia ajena
const BASE = process.argv[2] || 'http://localhost:5179/';
const SALIDA = path.resolve(process.argv[3] || 'docs/p5/evidencias');
const ETIQUETA = process.argv[4] || 'final';
fs.mkdirSync(SALIDA, { recursive: true });
const perfil = path.join(os.tmpdir(), 'claude-cdp-p5');
for (let i = 0; i < 10; i++) { try { fs.rmSync(perfil, { recursive: true, force: true }); break; } catch { await new Promise((r) => setTimeout(r, 400)); } }
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
  `--user-data-dir=${perfil}`, `--remote-debugging-port=${PORT}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 80; i++) { try { if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break; } catch {} await sleep(250); }
console.log('Navegador:', (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).Browser);
const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.addEventListener('open', r); ws.addEventListener('error', j); });
let id = 0; const pendientes = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pendientes.has(m.id)) { const { res, rej } = pendientes.get(m.id); pendientes.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
});
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pendientes.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evalua = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};

// Funciones auxiliares que se inyectan en la página.
const PRELUDIO = `
const h = {
  setVal(el, v) { const proto = el.tagName==='TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName==='SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto,'value').set.call(el, v); el.dispatchEvent(new Event(el.tagName==='SELECT' ? 'change' : 'input', {bubbles:true})); },
  val(id, v) { const el = document.getElementById(id); if (!el) throw new Error('sin campo ' + id); this.setVal(el, v); },
  btn(t) { return [...document.querySelectorAll('button, a.btn')].find(b => b.textContent.trim().startsWith(t)); },
  click(t) { const b = this.btn(t); if (!b) throw new Error('sin boton ' + t); b.click(); },
  wait(ms = 200) { return new Promise(r => setTimeout(r, ms)); },
  async ir(hash) { location.hash = hash; await this.wait(300); },
  async como(nombre) {
    if (this.btn('Salir')) { this.click('Salir'); await this.wait(300); }
    [...document.querySelectorAll('button.cuenta')].find(b => b.textContent.includes(nombre)).click();
    await this.wait(300);
  },
  async foto(idInput, nombre, tono) {
    const c = document.createElement('canvas'); c.width = 960; c.height = 640;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 960, 640); grad.addColorStop(0, tono[0]); grad.addColorStop(1, tono[1]);
    g.fillStyle = grad; g.fillRect(0, 0, 960, 640);
    g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = '600 40px Public Sans, sans-serif';
    g.fillText('Fotografía de ejemplo', 60, 330); g.font = '28px Public Sans, sans-serif'; g.fillText(nombre, 60, 380);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9));
    const file = new File([blob], nombre, { type: 'image/jpeg' });
    const dt = new DataTransfer(); dt.items.add(file);
    const input = document.getElementById(idInput); input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await this.wait(500);
  },
};
async function flu02() {
  await h.como('Ana');
  await h.ir('#/incidencia/CF-20261023-0042');
  h.click('Iniciar revisión'); await h.wait();
  h.val('m-urg', '3'); await h.wait();
  [...document.querySelectorAll('label.casilla')].find(l => l.textContent.includes('Validé la ubicación')).querySelector('input').click(); await h.wait();
  h.click('Guardar clasificación'); await h.wait();
  h.val('m-motdup', 'Misma ubicación, misma fuga y evidencia coincidente.'); await h.wait();
  h.click('Vincular 0048'); await h.wait();
  h.click('Asignar incidencia'); await h.wait(400);
}
async function resolver(conFoto) {
  await h.como('Javier');
  await h.ir('#/incidencia/CF-20261023-0042');
  h.val('t-dx', 'Junta del sifón deteriorada en el lavabo del fondo. La conexión pierde agua de forma continua al abrir la llave.');
  h.val('t-acc', 'Se cerró la llave de paso del lavabo y se delimitó el área húmeda. Se verificó que los otros lavabos funcionan.');
  h.val('t-tiempo', '1 día hábil'); await h.wait();
  h.click('Guardar diagnóstico'); await h.wait();
  h.val('t-just', 'Se requiere sustituir la junta del sifón.'); await h.wait();
  h.click('Poner en espera'); await h.wait();
  h.click('Reanudar atención'); await h.wait();
  h.val('t-trab', 'Se sustituyó la junta del sifón y se ajustó la conexión. Se abrió la llave de paso y se hicieron pruebas durante 15 minutos sin fugas.');
  h.val('t-msg', 'La fuga fue reparada. El lavabo funciona y el piso está seco. Supervisión verificará el trabajo antes de cerrar.'); await h.wait();
  if (conFoto) { await h.foto('t-foto', 'reparacion_sifon.jpg', ['#5f7f8f', '#c9d4e2']); h.click('Registrar resolución'); await h.wait(); }
}
async function cerrar() {
  await h.como('Elena');
  await h.ir('#/incidencia/CF-20261023-0042');
  document.querySelectorAll('fieldset input[type=checkbox]').forEach(c => c.click()); await h.wait();
  h.val('s-res', 'Reparación correcta. Sin fuga y con área segura para uso. Se autoriza el cierre.'); await h.wait();
  h.click('Validar y cerrar'); await h.wait(400);
}
`;

async function preparar(ancho = 1440, alto = 900) {
  await send('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: 1, mobile: ancho < 600 });
  await send('Page.navigate', { url: BASE + '#/' });
  await sleep(600);
  await evalua('localStorage.clear(); location.reload(); true');
  await sleep(900);
  for (let i = 0; i < 40; i++) { if ((await evalua('document.readyState')) === 'complete') break; await sleep(200); }
}
const resultados = [];
async function caso(id, nombre, codigo, { ancho = 1440, alto = 900 } = {}) {
  const inicio = Date.now();
  let r;
  try {
    await preparar(ancho, alto);
    r = await evalua(`(async () => { ${PRELUDIO}\n${codigo} })()`);
  } catch (e) { r = { ok: false, observado: 'Error: ' + e.message }; }
  await sleep(300);
  const png = await send('Page.captureScreenshot', { format: 'png' });
  const archivo = `${id}-${ETIQUETA}.png`;
  fs.writeFileSync(path.join(SALIDA, archivo), Buffer.from(png.data, 'base64'));
  resultados.push({ id, nombre, ok: r.ok, observado: r.observado, ms: Date.now() - inicio, evidencia: archivo, fecha: new Date().toISOString() });
  console.log(`${r.ok ? '✔' : '✖'} ${id} · ${nombre} — ${r.observado}`);
}

// CP-12 · FLU-01 en la interfaz: Lucía reporta en cuatro pasos y recibe folio (RF-003, RF-005).
await caso('CP-12', 'FLU-01: reportar en cuatro pasos y recibir folio', `
  await h.como('Lucía'); await h.ir('#/reportar');
  let avances = 0;
  h.val('edificio', 'Edificio B'); await h.wait(); h.val('nivel', document.querySelector('#nivel option:nth-child(2)').value); await h.wait();
  h.val('espacio', 'Sanitarios de hombres'); await h.wait();
  h.click('Continuar'); avances++; await h.wait();
  h.val('titulo', 'Fuga de agua en lavabo'); await h.wait();
  h.val('categoria', 'Plomería'); await h.wait();
  h.val('descripcion', 'Sale agua de la tubería del lavabo desde la mañana.'); await h.wait();
  h.click('Continuar'); avances++; await h.wait();
  h.click('Continuar'); avances++; await h.wait();
  document.querySelector('label.casilla input').click(); await h.wait();
  h.click('Enviar incidencia'); avances++; await h.wait(500);
  const folio = (document.body.innerText.match(/CF-\\d{8}-\\d{4}/) || [])[0];
  window.__avances = avances;
  return { ok: Boolean(folio) && avances === 4, observado: folio ? 'Folio mostrado: ' + folio + '; avances: ' + avances : 'Sin folio en pantalla' };
`);
// CP-13 · FLU-02: Mesa valida, vincula duplicado, clasifica y asigna (RF-006 a RF-009).
await caso('CP-13', 'FLU-02: validar, vincular duplicado, clasificar y asignar', `
  await flu02(); await h.ir('#/incidencia/CF-20261023-0042');
  const t = document.querySelector('h1').parentElement.innerText; // encabezado con la insignia de estado
  return { ok: /Asignado/.test(t), observado: /Asignado/.test(t) ? 'Insignia de la 0042: Asignado' : 'Insignia: ' + t.replace(/\s+/g, ' ') };
`);
// CP-14 · FLU-03: diagnóstico, espera, resolución con evidencia y cierre del Supervisor (RF-015, RF-016).
await caso('CP-14', 'FLU-03: diagnosticar, esperar, resolver con foto y cerrar', `
  await flu02(); await resolver(true); await cerrar(); await h.ir('#/incidencia/CF-20261023-0042');
  const t = document.querySelector('h1').parentElement.innerText;
  return { ok: /Cerrado/.test(t), observado: /Cerrado/.test(t) ? 'Insignia de la 0042: Cerrado' : 'Insignia: ' + t.replace(/\s+/g, ' ') };
`);
// CP-15 · RF-014 en la interfaz: el Supervisor filtra solo vencidas y cada fila muestra la marca.
await caso('CP-15', 'RF-014: filtro «Solo vencidas» del Supervisor', `
  await h.como('Elena'); await h.ir('#/inicio?vista=todas');
  h.setVal(document.getElementById('f-plazo'), 'vencidas'); await h.wait();
  const filas = [...document.querySelectorAll('tbody tr')];
  const marcadas = filas.filter(f => f.querySelector('.vencida')).length;
  return { ok: filas.length > 0 && marcadas === filas.length, observado: filas.length + ' filas; ' + marcadas + ' con marca Vencida' };
`);
// CP-16 · RNF-008 usabilidad/accesibilidad: todos los controles de acceso y reporte tienen nombre accesible.
await caso('CP-16', 'RNF-008: controles con etiqueta accesible (acceso y paso 1 del reporte)', `
  const sinNombre = new Set();
  const revisar = (paso) => document.querySelectorAll('input:not([type=hidden]), select, textarea').forEach(el => {
    const ok = (el.id && document.querySelector('label[for="' + el.id + '"]')) || el.closest('label') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
    if (!ok) sinNombre.add(paso + ':' + (el.id || el.name || el.type));
  });
  revisar('acceso');
  let total = document.querySelectorAll('input:not([type=hidden]), select, textarea').length;
  await h.como('Lucía'); await h.ir('#/reportar');
  revisar('paso1'); total += document.querySelectorAll('input:not([type=hidden]), select, textarea').length;
  return { ok: sinNombre.size === 0, observado: total + ' controles revisados; sin nombre accesible: ' + (sinNombre.size ? [...sinNombre].join(', ') : 'ninguno') };
`);
// CP-23 · RNF-006 usabilidad: a 375 px de ancho no hay desplazamiento horizontal en listado y reporte.
await caso('CP-23', 'RNF-006: vista a 375 px sin desplazamiento horizontal', `
  const medir = () => document.documentElement.scrollWidth;
  await h.como('Lucía'); const a = medir();
  await h.ir('#/reportar'); const b = medir();
  await h.como('Elena'); await h.ir('#/inicio?vista=todas'); const c = medir();
  return { ok: Math.max(a, b, c) <= 375, observado: 'scrollWidth: mis incidencias ' + a + ' px, reportar ' + b + ' px, supervisor ' + c + ' px' };
`, { ancho: 375, alto: 812 });

fs.writeFileSync(path.join(SALIDA, `sistema-${ETIQUETA}.json`), JSON.stringify(resultados, null, 1));
ws.close(); chrome.kill();

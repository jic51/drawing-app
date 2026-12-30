#!/usr/bin/env node
/* E1 — PASO 1: MIRAR, SIN TOCAR NADA.
 *
 * Jose, sobre exigir la amistad en las reglas: «si sale mal, la gente deja
 * de verse entre sí. Hay que impedir que eso pase».
 *
 * Por eso lo primero no es cambiar nada: es saber a quién afectaría. Este
 * script SOLO LEE. No escribe, no borra, no cambia una coma. Córrelo
 * cuantas veces quieras.
 *
 * Lo que contesta, que es lo único que importa antes de tocar las reglas:
 *
 *   1. ¿Cuántas amistades hay, y cuántas están aceptadas de verdad?
 *   2. ¿Hay alguna rota? (sin los dos, sin estado, consigo mismo,
 *      duplicada, o apuntando a una cuenta que ya no existe)
 *   3. ¿Cuántos amigos tiene cada persona? Este es el número que hay que
 *      apuntar ANTES y volver a mirar DESPUÉS. Si a alguien le baja, el
 *      cambio salió mal y hay que volver atrás.
 *   4. ¿Qué dibujos de los que hay ahora mismo QUEDARÍAN BLOQUEADOS si la
 *      regla ya estuviera puesta? Ese es el daño real, en número.
 *
 * CÓMO SE CORRE
 *
 *   node scripts/informe-amistades.js --clave "C:\\ruta\\a\\la-clave.json"
 *
 * Guárdalo para comparar después:
 *
 *   node scripts/informe-amistades.js --clave "..." > antes.txt
 *
 * ⚠️ La clave abre tu base de datos entera. Déjala FUERA del repo y bórrala
 *    al acabar. El .gitignore no la protege.
 */
const path = require('path');

const args = process.argv.slice(2);
const valor = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
const CLAVE = valor('--clave');

if (!CLAVE) {
  console.error('Falta --clave <ruta al .json de la cuenta de servicio>.');
  console.error('Lee las instrucciones al principio de este archivo.');
  process.exit(1);
}

let admin;
for (const sitio of ['firebase-admin', path.join(__dirname, '..', 'functions', 'node_modules', 'firebase-admin')]) {
  try { admin = require(sitio); break; } catch (e) { /* se prueba el siguiente */ }
}
if (!admin) {
  console.error('No encuentro firebase-admin.  cd functions && npm install && cd ..');
  process.exit(1);
}

const linea = (t = '') => console.log(t);
const titulo = t => { linea(); linea('── ' + t + ' ' + '─'.repeat(Math.max(0, 58 - t.length))); };

(async () => {
  admin.initializeApp({ credential: admin.credential.cert(require(path.resolve(CLAVE))) });
  const db = admin.firestore();

  /* ── Las personas ── */
  const users = await db.collection('users').get();
  const existe = new Set(users.docs.map(d => d.id));
  const nombre = new Map(users.docs.map(d => [d.id, '@' + ((d.data() || {}).username || d.id.slice(0, 6))]));
  const quien = uid => nombre.get(uid) || '(cuenta borrada ' + String(uid).slice(0, 6) + '…)';

  /* ── Las amistades ── */
  const ams = await db.collection('friendships').get();

  const aceptadasDe = new Map();   /* uid -> Set(uid) */
  const rotas = [];
  const vistas = new Map();        /* par ordenado -> nº de documentos */
  let aceptadas = 0, pendientes = 0, otroEstado = 0;

  const apunta = (a, b) => {
    if (!aceptadasDe.has(a)) aceptadasDe.set(a, new Set());
    aceptadasDe.get(a).add(b);
  };

  for (const doc of ams.docs) {
    const d = doc.data() || {};
    const u = Array.isArray(d.users) ? d.users : null;
    const id = doc.id.slice(0, 6) + '…';

    if (!u || u.length !== 2)        { rotas.push(`${id}  no tiene exactamente dos personas`); continue; }
    if (u[0] === u[1])               { rotas.push(`${id}  ${quien(u[0])} consigo mismo`); continue; }
    if (!d.status)                   { rotas.push(`${id}  sin estado`); continue; }
    for (const x of u) if (!existe.has(x)) rotas.push(`${id}  apunta a ${quien(x)}, que ya no existe`);

    const par = [u[0], u[1]].sort().join('|');
    vistas.set(par, (vistas.get(par) || 0) + 1);

    if (d.status === 'accepted')      { aceptadas++; apunta(u[0], u[1]); apunta(u[1], u[0]); }
    else if (d.status === 'pendiente') pendientes++;
    else { otroEstado++; rotas.push(`${id}  estado raro: "${d.status}"`); }
  }

  for (const [par, n] of vistas) {
    if (n > 1) {
      const [a, b] = par.split('|');
      rotas.push(`${quien(a)} y ${quien(b)} tienen ${n} documentos de amistad (duplicado)`);
    }
  }

  titulo('RESUMEN');
  linea(`  cuentas:            ${users.size}`);
  linea(`  amistades:          ${ams.size}`);
  linea(`    aceptadas:        ${aceptadas}`);
  linea(`    pendientes:       ${pendientes}`);
  if (otroEstado) linea(`    con otro estado:  ${otroEstado}`);

  titulo('AMIGOS POR PERSONA  (apunta estos números)');
  const porPersona = [...existe].map(uid => ({
    uid, n: (aceptadasDe.get(uid) || new Set()).size
  })).sort((a, b) => b.n - a.n || quien(a.uid).localeCompare(quien(b.uid)));
  let sinAmigos = 0;
  for (const p of porPersona) {
    if (!p.n) sinAmigos++;
    linea(`  ${String(p.n).padStart(3)}  ${quien(p.uid)}`);
  }
  linea(`  (${sinAmigos} sin ningún amigo aceptado)`);

  titulo('AMISTADES ROTAS');
  if (!rotas.length) linea('  ninguna. Todo en orden.');
  else {
    rotas.forEach(r => linea('  ⚠️  ' + r));
    linea();
    linea('  Arréglalas ANTES de tocar las reglas: una amistad rota con la');
    linea('  regla puesta es una pareja que deja de poder escribirse.');
  }

  /* ── Lo que de verdad decide: ¿qué se rompería HOY? ── */
  titulo('DIBUJOS QUE LA REGLA BLOQUEARÍA AHORA MISMO');
  const sk = await db.collection('sketches').select('from', 'to').get();
  let publicos = 0, propios = 0, conAmistad = 0;
  const bloqueados = [];
  for (const doc of sk.docs) {
    const d = doc.data() || {};
    if (!d.to || d.to === 'publico') { publicos++; continue; }
    if (d.to === d.from)             { propios++; continue; }
    const amigos = aceptadasDe.get(d.from);
    if (amigos && amigos.has(d.to))  { conAmistad++; continue; }
    bloqueados.push(`${quien(d.from)} → ${quien(d.to)}`);
  }
  linea(`  dibujos en total:        ${sk.size}`);
  linea(`  copias públicas:         ${publicos}   (la regla no las toca)`);
  if (propios) linea(`  para uno mismo:          ${propios}`);
  linea(`  con amistad aceptada:    ${conAmistad}   (seguirían funcionando)`);
  linea(`  SIN amistad aceptada:    ${bloqueados.length}`);
  if (bloqueados.length) {
    linea();
    const cuenta = new Map();
    bloqueados.forEach(b => cuenta.set(b, (cuenta.get(b) || 0) + 1));
    [...cuenta.entries()].sort((a, b) => b[1] - a[1])
      .forEach(([par, n]) => linea(`     ${String(n).padStart(3)} ×  ${par}`));
    linea();
    linea('  OJO: estos son dibujos que YA están enviados y seguirían');
    linea('  viéndose. Lo que la regla impide es mandar NUEVOS entre esas');
    linea('  parejas. Si aquí sale gente que se escribe de verdad, hay que');
    linea('  entender por qué no consta la amistad antes de seguir.');
  }

  titulo('QUÉ HACER CON ESTO');
  linea('  1. Guarda esta salida:  > antes.txt');
  linea('  2. Si hay amistades rotas, arréglalas primero.');
  linea('  3. Si «SIN amistad aceptada» no es 0, averigua por qué antes de');
  linea('     tocar nada. Ese número es la gente que se quedaría fuera.');
  linea('  4. Solo entonces se publican las reglas, y se vuelve a correr');
  linea('     esto para comparar: a nadie le puede BAJAR el número de');
  linea('     amigos. Si le baja, se vuelve atrás.');
  linea();
  linea('  Este script no ha escrito nada.');
  linea();
  process.exit(0);
})().catch(e => {
  console.error('\nSe rompió:', e.message);
  process.exit(1);
});

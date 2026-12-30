/* Genera MAPA.md leyendo el código. No se escribe a mano.
 *
 * POR QUÉ EXISTE. Jose: «estás leyendo el código una y otra vez cada vez
 * que pido algo». Tiene razón: la app es UN archivo de ~10.000 líneas, y
 * cada vez que hay que tocar algo hay que localizarlo primero.
 *
 * Preguntó si ayudaría un indexador de código (Graphify). Para este
 * proyecto no: esas herramientas valen por los enlaces ENTRE archivos
 * —qué importa qué, qué llama a qué— y aquí hay un archivo solo. Además
 * traen una dependencia y un índice que hay que reconstruir, en un
 * proyecto cuyo valor declarado es «sin librerías, sin build».
 *
 * Lo que sí ayuda es un índice: dónde está cada cosa y en qué líneas.
 * Y generado, no escrito a mano: un mapa desactualizado engaña más que no
 * tenerlo —la misma razón por la que PRODUCTO.md dice que un documento
 * desactualizado hace más daño que ninguno—.
 *
 *   node scripts/hacer-mapa.js
 */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8').split('\n');

/* ── Las secciones salen de los banners ══ del propio código ──────── */
function secciones(lineas) {
  const encontradas = [];
  for (let i = 0; i < lineas.length; i++) {
    if (!lineas[i].includes('═══')) continue;
    const t = (lineas[i + 1] || '').trim();
    if (!t || t.includes('═')) continue;
    if (/^[*/]/.test(t)) continue;
    if (/^(#|\.|const |let |var |@|function |if |async |\(|\})/.test(t)) continue;
    encontradas.push({ linea: i + 2, titulo: t.replace(/\s+/g, ' ') });
  }
  return encontradas.map((s, n) => ({
    ...s,
    fin: n + 1 < encontradas.length ? encontradas[n + 1].linea - 1 : lineas.length
  }));
}

/* ── Las funciones, para el índice alfabético ─────────────────────── */
function funciones(lineas) {
  const out = [];
  const re = /^\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/;
  lineas.forEach((l, i) => {
    const m = l.match(re);
    if (m) out.push({ nombre: m[1], linea: i + 1 });
  });
  return out;
}

/* Lo que no puede estar en dos sitios. Si alguna de estas desaparece o se
   duplica, el mapa lo enseña y es una señal de que algo se copió. */
const UN_SOLO_SITIO = [
  ['etiquetaDe',         'Cómo se llama una persona (@usuario)'],
  ['identidad',          'De dónde sale ese nombre'],
  ['pintarMiIdentidad',  'Tu nombre y avatar en la cabecera'],
  ['fondoDelDibujo',     'El fondo de un dibujo (se congela al 1er trazo)'],
  ['dibujarFirma',       'La firma: la misma en .png y en vídeo'],
  ['encuadrar',          'Encajar un dibujo sin recortarlo'],
  ['comprimirGaps',      'Acortar las pausas del replay'],
  ['redibujar',          'Limpiar + fondo + trazos'],
  ['medirLienzoReplay',  'El tamaño del lienzo del replay'],
  ['formatoCuenta',      'La cuenta atrás (días, horas, min, seg)'],
  ['fallo',              'Cómo se avisa de un error'],
  ['daIgual',            'Errores que de verdad dan igual'],
  ['guardarBorrador',    'El dibujo que sobrevive a recargar'],
  ['muxarMP4',           'El MP4 escrito a mano'],
  ['prepararVideo',      'Cuántos cuadros y a qué velocidad'],
];

function tabla(filas) {
  return filas.map(f => '| ' + f.join(' | ') + ' |').join('\n');
}

const app = leer('app/sketchsendv14.html');
const landing = leer('index.html');
const fns = leer('functions/index.js');

const secApp = secciones(app);
const fnApp = funciones(app);
const porNombre = new Map(fnApp.map(f => [f.nombre, f.linea]));

let md = `# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: \`node scripts/hacer-mapa.js\`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: ${new Date().toISOString().slice(0, 10)}

La app es **un solo archivo a propósito** (\`app/sketchsendv14.html\`,
${app.length.toLocaleString('es')} líneas). Este índice es para no tener que
recorrerlo entero cada vez.

⚠️ **\`app/index.html\` es una copia de \`app/sketchsendv14.html\`.** Se edita
el segundo y se copia al primero. Las líneas de aquí valen para los dos.

---

## Lo que NO puede estar en dos sitios

La regla del proyecto (ver \`ESTANDARES.md\`): si algo tiene que verse igual
en dos sitios, **se comparte, no se copia**. Estas son las funciones que lo
garantizan. Antes de escribir algo parecido a una de estas, úsala.

| Función | Qué garantiza | Línea |
|---|---|---|
${tabla(UN_SOLO_SITIO.map(([n, q]) => [`\`${n}\``, q, porNombre.has(n) ? porNombre.get(n) : '⚠️ no está']))}

---

## Archivos compartidos

| Archivo | Qué lleva | Quién lo carga |
|---|---|---|
| \`retos.js\` | Las 60 preguntas y el corte del día | app · landing · funciones |
| \`frase.js\` | La animación letra a letra | app · landing |
| \`marca.js\` | El lápiz del logo y su barrido | app · landing · GIF del correo |

---

## Las zonas del archivo

| Línea | Zona |
|---|---|
${secApp.map(s => `| ${s.linea}–${s.fin} | ${s.titulo} |`).join('\n')}

---

## Todas las funciones, por orden alfabético

${(() => {
  const orden = [...fnApp].sort((a, b) => a.nombre.localeCompare(b.nombre));
  const cols = [];
  for (let i = 0; i < orden.length; i += 3) {
    cols.push(orden.slice(i, i + 3).map(f => `\`${f.nombre}\` ${f.linea}`).join(' · '));
  }
  return cols.join('\n');
})()}

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| \`index.html\` | ${landing.length.toLocaleString('es')} | La landing |
| \`functions/index.js\` | ${fns.length.toLocaleString('es')} | Las ${fns.filter(l => /^exports\.\w+\s*=/.test(l)).length} funciones de servidor |
| \`firestore.rules\` | ${leer('firestore.rules').length.toLocaleString('es')} | Quién puede leer y escribir qué |
| \`sw.js\` / \`app/sw.js\` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
${(() => {
  const out = [];
  fns.forEach((l, i) => {
    const m = l.match(/^exports\.(\w+)\s*=\s*(\w+)/);
    if (m) out.push([`\`${m[1]}\``, i + 1, `\`${m[2]}\``]);
  });
  return tabla(out);
})()}

---

## Las pruebas

| Archivo | Qué cubre |
|---|---|
${(() => {
  const tests = fs.readdirSync(raiz).filter(f => /^test-.*\.js$/.test(f) && f !== 'test-server.js').sort();
  return tests.map(f => {
    const primeras = fs.readFileSync(path.join(raiz, f), 'utf8').split('\n').slice(0, 4).join(' ');
    const m = primeras.match(/\/\*\s*(?:¿)?([^\n*]{10,90})/);
    return `| \`${f}\` | ${m ? m[1].trim().replace(/\|/g, '-') : ''} |`;
  }).join('\n');
})()}

Se ejecutan todas con \`./test-todo.sh\` (Chromium y WebKit).
`;

fs.writeFileSync(path.join(raiz, 'MAPA.md'), md);
console.log('MAPA.md: ' + secApp.length + ' zonas, ' + fnApp.length + ' funciones');

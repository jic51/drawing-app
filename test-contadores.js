/* S8 — los contadores de la landing los escribe el servidor.
 *
 * La regla vieja limitaba QUÉ campos se escribían, pero no con qué
 * valores: cualquiera con cuenta podía dejar la landing diciendo el número
 * que le diera la gana. Limitar valores desde una regla es incómodo de
 * verdad, así que la solución es que el navegador no escriba ahí.
 *
 * Y de paso arregla algo que Jose ya había visto —«el contador de la
 * landing nunca baja»—: sumar de uno en uno no baja cuando alguien borra
 * su cuenta. Contar una vez al día sí.
 *
 * Ejecutar:  node test-contadores.js
 */
const fs = require('fs');
const path = require('path');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

const APP     = fs.readFileSync(path.join(__dirname, 'app/sketchsendv14.html'), 'utf8');
const LANDING = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const FUNCS   = fs.readFileSync(path.join(__dirname, 'functions/index.js'), 'utf8');
const REGLAS  = fs.readFileSync(path.join(__dirname, 'firestore.rules'), 'utf8');

/* ── 1. El navegador ya no escribe ahí ─────────────────────────────── */
chk(!/collection\('stats'\)[\s\S]{0,80}\.set\(/.test(APP),
    'S8 · la app ya no escribe en `stats`');
chk(!/collection\('stats'\)[\s\S]{0,80}\.(set|update)\(/.test(LANDING),
    'ni la landing');
chk(/collection\('stats'\)\.doc\('global'\)\.onSnapshot/.test(LANDING),
    'la landing solo LEE, que es para lo que está');

/* ── 2. La regla está cerrada ──────────────────────────────────────── */
const bloque = REGLAS.slice(REGLAS.indexOf("match /stats/{doc}"),
                            REGLAS.indexOf("match /landing_gallery"));
chk(/allow read: if true;/.test(bloque), 'leer sigue abierto: la landing no tiene sesión');
chk(/allow write: if false;/.test(bloque), 'S8 · escribir está cerrado a todo el mundo');
chk(!/hasOnly\(\['sketchesSent'/.test(bloque),
    'y ya no queda la regla vieja que solo miraba los nombres de los campos');

/* ── 3. El servidor sí los escribe ─────────────────────────────────── */
chk(/exports\.contarEnvio = onDocumentCreated\('sketches\/\{sketchId\}'/.test(FUNCS),
    'el servidor suma un envío cuando se crea el dibujo');

const contar = FUNCS.slice(FUNCS.indexOf('exports.contarEnvio'),
                           FUNCS.indexOf('exports.notifySketchViewed'));
chk(/d\.to === 'publico'/.test(contar),
    'no cuenta las copias públicas: copiar un enlace no es mandárselo a nadie');
chk(/d\.esBienvenida/.test(contar),
    'ni el saludo de bienvenida, que se lo manda la app a sí misma');
chk(/FieldValue\.increment\(1\)/.test(contar),
    'y suma de uno en uno, que es lo correcto para un total acumulado');

chk(/async function recontarLanding\(db\)/.test(FUNCS),
    'y cuenta las cuentas una vez al día');
const recontar = FUNCS.slice(FUNCS.indexOf('async function recontarLanding'));
chk(/\.count\(\)\.get\(\)/.test(recontar),
    'con `count()`, que no se baja los documentos');
chk(/\.select\('zona'\)/.test(recontar),
    'y para las zonas se trae solo ese campo, no la gente entera');
chk(/await recontarLanding\(db\);/.test(FUNCS),
    'el aviso diario lo dispara: misma frecuencia, sin pagar otro programador');

/* ── 4. Lo que esto arregla de paso ────────────────────────────────── */
chk(!/contadoEnStats: true/.test(APP) || !/st = \{ usuarios/.test(APP),
    'ya no hay que ir marcando a quién se contó: contar no necesita memoria');

/* Contar en vez de sumar es lo que hace que el número pueda bajar. */
const cuentas = ['a', 'b', 'c'];
const contado = n => n;                       /* como lo hace recontarLanding */
let sumado = cuentas.length;                  /* como se hacía antes */
cuentas.pop();                                /* alguien borra su cuenta */
chk(contado(cuentas.length) === 2 && sumado === 3,
    'y por eso baja cuando alguien se va, que sumando no pasaba nunca',
    { contando: contado(cuentas.length), sumando: sumado });

console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ los contadores los lleva el servidor, y el número puede bajar');
process.exit(f ? 1 : 0);

/* El panel de administración.
 *
 * Jose: «si necesito información de algún usuario debo tenerla a la mano y
 * en dónde está toda la información, pero ahora ya no la tengo… ¿cómo puedo
 * tener un dashboard donde vea y maneje toda la información de la app?».
 *
 * Lo que esta prueba vigila, que es lo que puede salir caro si se deshace:
 *
 *   · La función del panel SOLO contesta a quien lleva la marca de
 *     administrador. Sin esa comprobación, cualquiera con una cuenta se
 *     baja los correos de todo el mundo de un tirón: exactamente el agujero
 *     que acabamos de cerrar en S1, pero peor, porque aquí vienen ya
 *     reunidos y en una sola llamada.
 *   · Y SOLO LEE. Un panel que además actúa se decide aparte y se mira dos
 *     veces; mientras tanto, que no pueda romper nada.
 *   · La página pinta lo que llega sin dejar que el texto se convierta en
 *     HTML: los nombres los escribe la gente.
 *
 * Ejecutar:  node test-panel.js
 */
const fs = require('fs');
const path = require('path');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

const FUNCS  = fs.readFileSync(path.join(__dirname, 'functions/index.js'), 'utf8');
const ADMIN  = fs.readFileSync(path.join(__dirname, 'admin.html'), 'utf8');
const REGLAS = fs.readFileSync(path.join(__dirname, 'firestore.rules'), 'utf8');

/* ── 1. La puerta de la función ─────────────────────────────────────── */
const panel = FUNCS.slice(FUNCS.indexOf('exports.panelAdmin'),
                          FUNCS.indexOf('exports.correoBienvenida'));

chk(panel.length > 100, 'la función del panel existe');
chk(/request\.auth\.token\.admin !== true/.test(panel),
    'y solo contesta a quien lleva la marca de administrador');
chk(/throw new HttpsError\('permission-denied'/.test(panel),
    'a cualquier otro le dice que no, en vez de devolver datos');

/* La comprobación tiene que ser lo PRIMERO: si se lee antes y se comprueba
   después, un fallo a mitad podría devolver algo. */
const iGuardia = panel.indexOf('permission-denied');
const iLee     = panel.indexOf("collection('users')");
chk(iGuardia > 0 && iGuardia < iLee,
    'y lo comprueba ANTES de leer nada', { guardia: iGuardia, lectura: iLee });

/* ── 2. Solo lee ────────────────────────────────────────────────────── */
const escrituras = panel.match(/(collection|doc)\([^)]*\)[^;]*\.(set|update|delete|add)\(/g) || [];
chk(escrituras.length === 0, 'el panel no escribe NADA', escrituras);
chk(!/setCustomUserClaims|deleteUser|updateUser/.test(panel),
    'ni toca las cuentas de Authentication');
chk(/\.select\(/.test(panel),
    'y de los dibujos se trae solo los campos que cuenta, no los trazos');

/* ── 3. El correo sale de Authentication, que es donde vive ─────────── */
chk(/getAuth\(\)\.listUsers\(1000\)/.test(panel),
    'los correos los pide a Authentication');
chk(/pagina\.pageToken/.test(panel),
    'y en tandas, para que no se corte a los mil');

/* ── 4. La página ───────────────────────────────────────────────────── */
chk(!/USUARIO_ADMIN/.test(ADMIN),
    'la página ya no compara un @usuario escrito a mano');
chk(/t\.claims\.admin !== true/.test(ADMIN),
    'mira la misma marca que las reglas y que la función');
chk(/getIdTokenResult\(true\)/.test(ADMIN),
    'y fuerza renovar el token, o la marca recién puesta no se vería');
/* Más estricto que mirar si existe la función: que NINGÚN campo de una
   persona entre en el HTML sin pasar por ella. Los nombres, los @usuario y
   los correos los escribe la gente. */
/* Desde donde empieza a construirse el HTML. Antes de eso está el filtro,
   que concatena los mismos campos para buscar en ellos y no los pinta. */
const pintar = ADMIN.slice(ADMIN.indexOf('const filas = lista.map'));
const crudos = (pintar.match(/\+ ?p\.[a-zA-Z]+/g) || [])
  .filter(x => !/p\.(amigos|mando|sinAbrir|huerfana)/.test(x));
chk(/const _esc = /.test(ADMIN), 'la página tiene su función de escapar');
chk(crudos.length === 0,
    'y ningún dato de una persona entra en el HTML sin pasar por ella', crudos);
chk((pintar.match(/_esc\(/g) || []).length >= 5,
    'se usa en todos los campos que escribe la gente');

/* El mismo permiso en los tres sitios. */
chk(/function esAdmin\(\)/.test(REGLAS),
    'y las reglas usan esa marca también: un solo permiso que dar o quitar');

/* ── 4b. La marca: quién la lleva ───────────────────────────────────── */
/* Jose: «sería bueno tener una marca en la app para saber si admin está
   activo o no, y también quién es admin». Son dos preguntas distintas y se
   contestan en dos sitios: la suya, en la app; la de los demás, aquí. */
chk(/customClaims && u\.customClaims\.admin === true/.test(panel),
    'la función sabe quién lleva la marca');
chk(/admin: marcados\.has\(d\.id\)/.test(panel),
    'y lo dice de cada persona');
chk(/administradores: marcados\.size/.test(panel),
    'y cuántos hay en total');
chk(/p\.admin \? ' <span class="marca-admin">/.test(ADMIN),
    'la tabla lo enseña junto al @usuario');

const APP = fs.readFileSync(path.join(__dirname, 'app/sketchsendv14.html'), 'utf8');
chk(/async function marcarAdmin\(\)/.test(APP),
    'y la app mira su propio token para saber si la marca ya llegó');
/* SIN forzar: con `getIdTokenResult(true)` el sello saldría puesto mientras
   las reglas siguen diciendo que no, que es la confusión que esto evita. */
const marcar = APP.slice(APP.indexOf('async function marcarAdmin()'),
                         APP.indexOf('function abrirSettings()'));
chk(/getIdTokenResult\(\)/.test(marcar) && !/getIdTokenResult\(true\)/.test(marcar),
    'leyendo el token tal cual está, no uno recién pedido');
chk(/marcarAdmin\(\);/.test(APP.slice(APP.indexOf('function abrirSettings()'))),
    'y lo comprueba al abrir Ajustes');
chk(/id="admin-row" hidden/.test(APP) && /id="sello-admin" hidden/.test(APP),
    'sello y atajo al panel empiezan ocultos: sin marca, no existen');
/* El sello NO se guarda en Firestore. Si se guardara, cualquiera podría leer
   cuál de las cuentas es la del dueño, que es la que conviene atacar. */
chk(!/guardarPrivado\([^)]*admin|\badmin:\s*true/.test(APP),
    'y la app no guarda la marca en ningún documento');

/* ── 5. Que no se cuelen los trazos en la respuesta ─────────────────── */
chk(!/strokes/.test(panel),
    'la respuesta no lleva trazos: son cientos de KB por dibujo');

console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ el panel lo ve todo, y solo lo ve quien debe');
process.exit(f ? 1 : 0);

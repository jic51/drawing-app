/* S1 + S3 — lo privado aparte, y el @usuario único de verdad.
 *
 * S1: `users/{uid}` lo podía leer cualquiera con cuenta, y dentro iban el
 *     correo, el token de avisos y la lista de bloqueados. Crear una cuenta
 *     y bajarse los correos de las 17 personas era UNA consulta.
 *
 * S3: el @usuario único se comprobaba en el NAVEGADOR —una consulta y
 *     luego una escritura—, así que por la API se podía tomar `@jose`.
 *
 * Los dos se arreglan con lo mismo, y por eso van juntos: sacar la
 * búsqueda a `apodos/{clave}` es lo que permite cerrar `users`, y de paso
 * hace que el nombre lo garantice Firestore y no nosotros.
 *
 * Esta prueba vigila que nada de eso se deshaga en silencio:
 *
 *   · que el correo, el token y los bloqueados se escriban en el privado y
 *     NO en el documento que todo el mundo puede leer;
 *   · que se lea del privado, con caída al viejo mientras quede alguna
 *     cuenta sin mudar;
 *   · que tomar un @usuario sea una escritura, no una pregunta;
 *   · que borrar la cuenta se lleve también los apodos y el privado.
 *
 * Ejecutar:  node test-privados.js      (o NAVEGADOR=webkit node ...)
 */
const fs = require('fs');
const path = require('path');
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

const APP    = fs.readFileSync(path.join(__dirname, 'app/sketchsendv14.html'), 'utf8');
const FUNCS  = fs.readFileSync(path.join(__dirname, 'functions/index.js'), 'utf8');
const REGLAS = fs.readFileSync(path.join(__dirname, 'firestore.rules'), 'utf8');

/* Firestore de mentira que anota CADA escritura con su ruta completa.
   Es lo único que importa aquí: en qué documento acaba cada dato. */
const FALSO = `
  window.__w = [];      /* escrituras: { ruta, datos, modo } */
  window.__del = [];    /* borrados */
  window.__docs = {};   /* lo que devuelven las lecturas */
  window.__fallarApodo = null;

  (0, eval)(\`
    auth = { currentUser: { uid: 'u-yo', displayName: 'Jose', email: 'yo@ejemplo.com' } };
    db = (function () {
      function doc(ruta) {
        return {
          get: function () {
            var d = window.__docs[ruta];
            return Promise.resolve({ exists: !!d, id: ruta.split('/').pop(), data: function () { return d || {}; } });
          },
          set: function (datos, opts) {
            if (window.__fallarApodo && ruta.indexOf('apodos/') === 0 && ruta === window.__fallarApodo) {
              return Promise.reject(new Error('permission-denied'));
            }
            window.__w.push({ ruta: ruta, datos: datos, modo: (opts && opts.merge) ? 'merge' : 'set' });
            window.__docs[ruta] = Object.assign({}, window.__docs[ruta] || {}, datos);
            return Promise.resolve();
          },
          update: function (datos) {
            window.__w.push({ ruta: ruta, datos: datos, modo: 'update' });
            window.__docs[ruta] = Object.assign({}, window.__docs[ruta] || {}, datos);
            return Promise.resolve();
          },
          delete: function () { window.__del.push(ruta); return Promise.resolve(); },
          onSnapshot: function () { return function () {}; },
          collection: function (sub) { return { doc: function (id) { return doc(ruta + '/' + sub + '/' + id); } }; }
        };
      }
      function col(nombre) {
        return {
          doc: function (id) { return doc(nombre + '/' + id); },
          add: function (d) { window.__w.push({ ruta: nombre + '/(nuevo)', datos: d, modo: 'add' });
                              return Promise.resolve({ id: 'NUEVO' }); },
          where: function () { return this; },
          limit: function () { return this; },
          get: function () { return Promise.resolve({ empty: true, size: 0, docs: [], forEach: function () {} }); }
        };
      }
      return { collection: col };
    })();
  \`);
  if (!window.firebase) window.firebase = {};
  if (!firebase.firestore) firebase.firestore = {};
  firebase.firestore.FieldValue = {
    serverTimestamp: () => 'TS',
    delete: () => 'BORRAR',
    arrayUnion: (x) => ({ union: x }),
    arrayRemove: (x) => ({ remove: x })
  };
  (0, eval)("modoInvitado = false; usuario = 'jose';");
  window.hayCuenta = () => true;
`;

(async () => {
  /* ── Lo que se puede leer del código, sin navegador ──────────────── */

  chk(/match \/apodos\/\{clave\}/.test(REGLAS),
      'S3 · las reglas declaran la colección de apodos');
  chk(/allow create: if request\.auth != null\s*\n\s*&& request\.resource\.data\.keys\(\)\.hasOnly\(\['uid'\]\)/.test(REGLAS),
      'S3 · un apodo solo se puede CREAR, y solo con un uid dentro');
  chk(/allow list: if false;[\s\S]{0,400}match \/privado/.test(REGLAS),
      'S1 · `users` ya no se puede recorrer: nadie puede cosechar correos');
  chk(/match \/privado\/\{doc\} \{\s*\n\s*allow read, write: if request\.auth != null && request\.auth\.uid == userId;/.test(REGLAS),
      'S1 · el documento privado es solo de su dueño');
  chk(/users\/\$\(otro\)\/privado\/datos/.test(REGLAS),
      'S1 · bloquear sigue funcionando: la regla mira la lista en el privado');

  chk(/function privadoDe\(db, uid\)/.test(FUNCS),
      'el servidor sabe leer el privado');
  chk(/privadoDe\(db, to\)/.test(FUNCS) && /privadoDe\(db, autor\)/.test(FUNCS),
      'y los dos avisos sacan el token de ahí');
  chk(/collectionGroup\('privado'\)/.test(FUNCS),
      'el aviso diario los recoge sin recorrer `users`');
  chk(/getAuth\(\)\.getUser\(event\.params\.uid\)/.test(FUNCS),
      'el correo de bienvenida pide el correo a Authentication, no al documento');
  chk(!/const correo = String\(datos\.email/.test(FUNCS),
      'y ya no lo saca del documento público');

  /* ── Y lo que hace falta un navegador para ver ───────────────────── */
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 915 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(2600);
  await p.evaluate(FALSO);

  const rutas = () => p.evaluate(() => window.__w.map(x => x.ruta));

  /* 1 · El token de avisos ── */
  const token = await p.evaluate(async () => {
    window.__w = [];
    await guardarPrivado('u-yo', { fcmToken: 'tok123' });
    return window.__w;
  });
  chk(token.length === 1 && token[0].ruta === 'users/u-yo/privado/datos',
      'S1 · el token de avisos se guarda en el privado', token);
  chk(token[0].modo === 'merge',
      'y con merge, porque el privado puede no existir todavía', token);

  /* 2 · Bloquear ── */
  const bloq = await p.evaluate(async () => {
    window.__w = [];
    await guardarPrivado('u-yo', { bloqueados: firebase.firestore.FieldValue.arrayUnion('u-otro') });
    return window.__w.map(x => x.ruta);
  });
  chk(bloq.every(r => r.includes('/privado/datos')),
      'S1 · a quién has bloqueado no acaba en el documento público', bloq);

  /* 3 · Leer: primero el privado, y si no está, el de siempre ── */
  const lectura = await p.evaluate(async () => {
    window.__docs = {};
    window.__docs['users/u-a/privado/datos'] = { email: 'nuevo@x.com', bloqueados: ['z'] };
    const nuevo = await datosPrivados('u-a');
    /* Una cuenta sin mudar: solo tiene el documento viejo. */
    window.__docs['users/u-b'] = { email: 'viejo@x.com', fcmToken: 'tokViejo' };
    const viejo = await datosPrivados('u-b');
    return { nuevo, viejo };
  });
  chk(lectura.nuevo.email === 'nuevo@x.com',
      'se lee del privado cuando existe', lectura);
  chk(lectura.viejo.fcmToken === 'tokViejo',
      'y cae al documento de siempre mientras quede alguna cuenta sin mudar', lectura);

  /* 4 · Buscar a alguien: un documento por su nombre, no una consulta ── */
  const buscar = await p.evaluate(async () => {
    window.__docs = {};
    window.__docs['apodos/roger']  = { uid: 'u-roger' };
    window.__docs['apodos/XK9P2M'] = { uid: 'u-roger' };
    return {
      porNombre: await buscarUid('roger'),
      conArroba: await buscarUid('@roger'),
      porCodigo: await buscarUid('xk9p2m'),
      nadie:     await buscarUid('nosoynadie'),
    };
  });
  chk(buscar.porNombre === 'u-roger' && buscar.conArroba === 'u-roger',
      'S1 · se encuentra a alguien por su @usuario sin leer a todo el mundo', buscar);
  chk(buscar.porCodigo === 'u-roger',
      'y por su código corto, que va en MAYÚSCULAS y nunca choca', buscar);
  chk(buscar.nadie === null, 'y quien no existe no aparece', buscar);

  /* 5 · El @usuario se toma escribiendo, no preguntando ──
     `estadoUsername` y `hayCuenta` se guardan detrás de `firebaseReady`,
     que es const y sin un Firebase de verdad vale false, así que aquí
     devuelven 'error' hagas lo que hagas. Lo que sí se puede comprobar es
     de dónde sale la respuesta, que es lo que cambió. */
  const duenyo = await p.evaluate(async () => {
    window.__docs = { 'apodos/tomado': { uid: 'u-otro' } };
    return { deOtro: await uidDeApodo('tomado'), libre: await uidDeApodo('libre') };
  });
  chk(duenyo.deOtro === 'u-otro', 'S3 · un @usuario tomado dice de quién es', duenyo);
  chk(duenyo.libre === null, 'y uno libre no es de nadie', duenyo);

  chk(/const duenyo = \(await uidDeApodo\(raw\)\)/.test(APP),
      'S3 · el indicador en vivo pregunta por el apodo, no recorre `users`');
  chk(/return \(uidPropio && duenyo === uidPropio\) \? 'libre' : 'tomado';/.test(APP),
      'y el tuyo propio no te bloquea a ti mismo');
  chk(/await db\.collection\('apodos'\)\.doc\(raw\)\.set\(\{ uid \}\);[\s\S]{0,300}err_username_taken/.test(APP),
      'S3 · al confirmar, tomar el nombre es una ESCRITURA: si falla, es de otro');
  chk(!/collection\('users'\)\.where\('username','=='/.test(APP),
      'y ya no queda ninguna consulta que recorra `users` por @usuario');

  /* 6 · El correo NO se guarda en Firestore, ni público ni privado ──
     Jose, viendo que a su cuenta le faltaba: «no me parece bien que
     perdamos datos importantes». El código de antes copiaba el correo al
     privado sin esperar Y lo borraba del público en la misma pasada: si la
     copia fallaba, el borrado salía igual. Pero la respuesta no es copiar
     mejor, es no guardarlo: nadie lo lee de Firestore. */
  chk(!/guardarPrivado\([^)]*\{ *email/.test(APP),
      'el correo ya no se escribe en Firestore, ni siquiera en el privado');
  chk(!/updates\.email = /.test(APP),
      'y la app no borra nada de refilón al entrar');
  chk(/auth\?\.currentUser\?\.email/.test(APP),
      'la app enseña TU correo desde Authentication, que es donde vive');
  chk(/getAuth\(\)\.getUser\(event\.params\.uid\)/.test(FUNCS),
      'y el servidor lo pide ahí también: no se puede perder');

  const SCRIPT = fs.readFileSync(path.join(__dirname, 'scripts/mudar-privados.js'), 'utf8');
  chk(/if \(LIMPIAR && yaHay\.exists\)/.test(SCRIPT),
      'la limpieza solo quita del público lo que YA está en el privado');
  chk(/const A_QUITAR = CAMPOS\.concat\(\['email'\]\);/.test(SCRIPT),
      'y las copias viejas del correo se quitan ahí, a mano y avisando');

  /* 7 · Borrar la cuenta se lleva TODO ── */
  chk(/refPrivado\(uid\)\.delete\(\)/.test(APP),
      'borrar la cuenta borra el privado');
  chk(/collection\('apodos'\)\.doc\(k\)\.delete\(\)/.test(APP),
      'y suelta sus apodos, para que su @usuario vuelva a estar libre');

  /* ── 8. E1, paso 1: el informe NO puede escribir ─────────────────
     Jose, sobre exigir la amistad en las reglas: «si sale mal, la gente
     deja de verse entre sí. Hay que impedir que eso pase». Por eso el
     primer paso es solo mirar, y esto vigila que siga siendo solo mirar.
     Un informe que un día empiece a «arreglar» cosas por su cuenta es
     exactamente lo que no queremos. */
  const INFORME = fs.readFileSync(path.join(__dirname, 'scripts/informe-amistades.js'), 'utf8');
  const escrituras = INFORME.match(/(collection|doc)\([^)]*\)[^;]*\.(set|update|delete|add)\(/g) || [];
  chk(escrituras.length === 0,
      'E1 · el informe de amistades no escribe NADA en Firestore', escrituras);
  const llamadas = (INFORME.match(/db\.[a-zA-Z]+/g) || []);
  chk(llamadas.every(l => l === 'db.collection'),
      'y lo único que toca de la base de datos es leer colecciones', [...new Set(llamadas)]);
  chk(/\.select\('from', 'to'\)/.test(INFORME),
      'de los dibujos se trae solo dos campos, no los trazos de todos');

  /* ── 9. Ningún uid escrito en las reglas ─────────────────────────
     Jose: «siempre tengo que buscar mi usuario en Firebase, copiar, pegar
     y desplegar». Ser administrador pasa a ser una marca en la cuenta, no
     un uid en un archivo — y de paso el uid del administrador deja de
     estar en un repositorio público diciendo a qué cuenta apuntar. */
  chk(/function esAdmin\(\)/.test(REGLAS) && !/ADMIN_UID/.test(REGLAS),
      'las reglas preguntan por la marca, no por un uid');
  chk(!/[a-zA-Z0-9]{25,}/.test(REGLAS),
      'y no queda ningún uid escrito en el archivo');
  chk(/request\.auth\.token\.get\('admin', false\) == true/.test(REGLAS),
      'con `get` y un valor por defecto: sin marca, deniega');

  const ADMIN = fs.readFileSync(path.join(__dirname, 'scripts/hacer-admin.js'), 'utf8');
  chk(/Object\.assign\(\{\}, cuenta\.customClaims \|\| \{\}\)/.test(ADMIN),
      'poner la marca conserva las otras que pudiera tener la cuenta');
  chk(/SAL DE LA APP Y VUELVE A ENTRAR/.test(ADMIN),
      'y avisa de que hay que renovar la sesión, o parecerá que no funcionó');

  const propios = erroresDeLaApp(errs);
  if (propios.length) chk(false, 'sin errores de la app', propios);
  else chk(true, 'sin errores de la app');

  await b.close();
  await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ lo privado está aparte, y el @usuario lo garantiza Firestore');
  process.exit(f ? 1 : 0);
})();

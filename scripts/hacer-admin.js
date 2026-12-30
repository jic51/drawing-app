#!/usr/bin/env node
/* MARCAR UNA CUENTA COMO ADMINISTRADORA. SE HACE UNA VEZ.
 *
 * Jose: «¿es posible que yo te dé mi id de usuario y tú la incluyas en las
 * reglas cada vez? Porque siempre tengo que buscar mi usuario en Firebase,
 * copiar, pegar y desplegar, y si lo haces cuatro o cinco veces al día
 * siempre lo tengo que hacer yo».
 *
 * Esto lo resuelve mejor: en vez de escribir tu uid en las reglas, se le
 * pone una MARCA a tu cuenta («custom claim» de Firebase Authentication).
 * Las reglas preguntan por la marca, no por un uid, así que:
 *
 *   · no hay que volver a tocar `firestore.rules` por esto nunca;
 *   · tu uid deja de estar escrito en un repositorio público, donde le
 *     decía a cualquiera a qué cuenta apuntar;
 *   · y dar o quitar permisos pasa a ser una orden de una línea.
 *
 * CÓMO SE CORRE
 *
 *   node scripts/hacer-admin.js --clave "C:\\ruta\\clave.json" --usuario jose
 *
 * Enseña lo que haría y no cambia nada. Para hacerlo de verdad:
 *
 *   node scripts/hacer-admin.js --clave "..." --usuario jose --hazlo
 *
 * Para quitárselo a alguien:  --quitar --hazlo
 * Para ver quién la tiene:    --ver
 *
 * ⚠️ DESPUÉS DE PONERLA, SAL DE LA APP Y VUELVE A ENTRAR. La marca viaja
 *    dentro del token de sesión, y el que tienes abierto se emitió antes y
 *    no la lleva. Hasta que no se renueve, las reglas seguirán diciendo
 *    que no. Dura como mucho una hora, pero salir y entrar es inmediato.
 *
 * ⚠️ La clave abre tu proyecto entero. Déjala FUERA del repo y bórrala al
 *    acabar. El .gitignore no la protege.
 */
const path = require('path');

const args = process.argv.slice(2);
const tiene = f => args.includes(f);
const valor = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };

const CLAVE   = valor('--clave');
const USUARIO = valor('--usuario');
const HAZLO   = tiene('--hazlo');
const QUITAR  = tiene('--quitar');
const VER     = tiene('--ver');

if (!CLAVE) {
  console.error('Falta --clave <ruta al .json de la cuenta de servicio>.');
  console.error('Lee las instrucciones al principio de este archivo.');
  process.exit(1);
}
if (!VER && !USUARIO) {
  console.error('Falta --usuario <tu @usuario, sin la arroba>.  O usa --ver.');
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

(async () => {
  admin.initializeApp({ credential: admin.credential.cert(require(path.resolve(CLAVE))) });
  const db = admin.firestore();
  const auth = admin.auth();

  /* ── Quién la tiene ── */
  if (VER) {
    console.log('\nCuentas con la marca de administrador:\n');
    let n = 0, pagina = await auth.listUsers(1000);
    for (;;) {
      for (const u of pagina.users) {
        if (u.customClaims && u.customClaims.admin === true) {
          const doc = await db.collection('users').doc(u.uid).get();
          const nom = doc.exists ? '@' + (doc.data().username || '?') : '(sin perfil)';
          console.log(`  ${nom}   ${u.email || '(sin correo)'}`);
          n++;
        }
      }
      if (!pagina.pageToken) break;
      pagina = await auth.listUsers(1000, pagina.pageToken);
    }
    if (!n) {
      console.log('  Ninguna.');
      console.log('\n  Mientras no haya ninguna, las denuncias y el dibujo de');
      console.log('  bienvenida están cerrados a todo el mundo, tú incluido.');
    }
    console.log('');
    process.exit(0);
  }

  /* ── El uid detrás del @usuario, sin que haya que buscarlo a mano ── */
  const nombre = String(USUARIO).trim().replace(/^@/, '').toLowerCase();
  let uid = null;

  const apodo = await db.collection('apodos').doc(nombre).get();
  if (apodo.exists) uid = apodo.data().uid;
  if (!uid) {
    const snap = await db.collection('users').where('username', '==', nombre).limit(1).get();
    if (!snap.empty) uid = snap.docs[0].id;
  }
  if (!uid) {
    console.error(`\nNo existe ninguna cuenta con el @usuario "${nombre}".`);
    console.error('Míralo bien: va sin arroba y en minúsculas.\n');
    process.exit(1);
  }

  const cuenta = await auth.getUser(uid);
  const yaLaTiene = !!(cuenta.customClaims && cuenta.customClaims.admin === true);

  console.log('');
  console.log(`  @usuario:  ${nombre}`);
  console.log(`  correo:    ${cuenta.email || '(sin correo)'}`);
  console.log(`  uid:       ${uid}`);
  console.log(`  ahora:     ${yaLaTiene ? 'ES administradora' : 'no es administradora'}`);
  console.log('');

  if (QUITAR && !yaLaTiene) { console.log('  No la tiene. No hay nada que quitar.\n'); process.exit(0); }
  if (!QUITAR && yaLaTiene) { console.log('  Ya la tiene. No hay nada que hacer.\n'); process.exit(0); }

  console.log(`  ${QUITAR ? 'SE LE QUITARÍA' : 'SE LE PONDRÍA'} la marca de administrador.`);

  if (!HAZLO) {
    console.log('\n  ESTO FUE UN ENSAYO. No se cambió nada. Añade --hazlo.\n');
    process.exit(0);
  }

  /* Se conservan las otras marcas que pudiera tener: sobrescribir el objeto
     entero borraría cualquier cosa que se añada en el futuro. */
  const marcas = Object.assign({}, cuenta.customClaims || {});
  if (QUITAR) delete marcas.admin; else marcas.admin = true;
  await auth.setCustomUserClaims(uid, marcas);

  console.log(`\n  Hecho. @${nombre} ${QUITAR ? 'ya no es' : 'ES'} administrador.`);
  console.log('\n  ⚠️ SAL DE LA APP Y VUELVE A ENTRAR. La marca viaja dentro del');
  console.log('     token de sesión, y el que tienes abierto se emitió antes y');
  console.log('     no la lleva. Hasta que no se renueve, las reglas seguirán');
  console.log('     diciendo que no.\n');
  process.exit(0);
})().catch(e => {
  console.error('\nSe rompió:', e.message);
  process.exit(1);
});

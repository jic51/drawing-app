#!/usr/bin/env node
/* LA MUDANZA (S1 + S3). Se corre UNA vez, desde tu ordenador.
 *
 * Mueve de `users/{uid}` a `users/{uid}/privado/datos`:
 *     email, fcmToken, fcmUpdatedAt, bloqueados, avisoDiario
 * y crea en `apodos/` un documento por cada @usuario y cada código corto.
 *
 * NO BORRA NADA del documento viejo. Copiar y borrar en el mismo paso es
 * lo que convierte un fallo a mitad en pérdida de datos: aquí, si algo
 * falla, lo de antes sigue entero y la app sigue leyéndolo, porque todas
 * sus lecturas caen al documento de siempre cuando el privado no está.
 * Limpiar los campos viejos es un paso aparte, para después, con `--limpiar`.
 *
 * CÓMO SE CORRE
 *
 *   1. Una clave de servicio de Firebase:
 *      Consola → ⚙ Configuración del proyecto → Cuentas de servicio →
 *      «Generar nueva clave privada». Te baja un .json.
 *
 *   2. Desde la raíz del repo:
 *        node scripts/mudar-privados.js --clave ~/Downloads/esa-clave.json
 *
 *      Primero enseña lo que haría y no escribe nada. Para escribir:
 *        node scripts/mudar-privados.js --clave ... --hazlo
 *
 *   3. Cuando el recuento cuadre, publica las reglas nuevas:
 *        firebase deploy --only firestore:rules
 *
 *   4. Y días después, con todo funcionando:
 *        node scripts/mudar-privados.js --clave ... --limpiar --hazlo
 *
 * ⚠️ Ese .json abre tu base de datos ENTERA, sin pasar por las reglas.
 *    Déjalo FUERA del repo —en Descargas está bien— y bórralo al acabar.
 *    El `.gitignore` no lo ignora: si lo metes aquí, se sube.
 */
const path = require('path');

const args = process.argv.slice(2);
const tiene = f => args.includes(f);
const valor = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };

const CLAVE   = valor('--clave');
const HAZLO   = tiene('--hazlo');
const LIMPIAR = tiene('--limpiar');

if (!CLAVE) {
  console.error('Falta --clave <ruta al .json de la cuenta de servicio>.');
  console.error('Lee las instrucciones al principio de este archivo.');
  process.exit(1);
}

/* `firebase-admin` ya está instalado en `functions/`, que es donde lo usan
   las Cloud Functions. Node no mira ahí por su cuenta —busca hacia arriba
   desde este archivo, nunca hacia dentro de otra carpeta—, así que se le
   dice dónde está. Así no hay que instalar nada otra vez. */
let admin;
for (const sitio of ['firebase-admin', path.join(__dirname, '..', 'functions', 'node_modules', 'firebase-admin')]) {
  try { admin = require(sitio); break; } catch (e) { /* se prueba el siguiente */ }
}
if (!admin) {
  console.error('No encuentro firebase-admin.');
  console.error('Lo más fácil:  cd functions && npm install && cd ..');
  console.error('Y vuelve a correr esto desde la raíz del repo.');
  process.exit(1);
}

/* Lo que se muda al privado. `email` NO está: no se guarda en Firestore,
   vive en Authentication, que es de donde lo leen la app y el servidor.
   Pero sí hay que QUITARLO de los documentos públicos donde quedó de
   antes, y eso lo hace --limpiar. */
const CAMPOS  = ['fcmToken', 'fcmUpdatedAt', 'bloqueados', 'avisoDiario'];
const A_QUITAR = CAMPOS.concat(['email']);

(async () => {
  admin.initializeApp({ credential: admin.credential.cert(require(path.resolve(CLAVE))) });
  const db = admin.firestore();

  const snap = await db.collection('users').get();
  console.log(`\n${snap.size} cuentas.\n`);

  let mudadas = 0, apodos = 0, limpiadas = 0, yaEstaban = 0;
  const avisos = [];

  for (const doc of snap.docs) {
    const uid = doc.id;
    const d = doc.data() || {};
    const quien = d.username ? '@' + d.username : uid.slice(0, 8);

    /* ── 1. Lo privado ── */
    const privado = {};
    for (const c of CAMPOS) if (d[c] !== undefined) privado[c] = d[c];

    const refPriv = db.collection('users').doc(uid).collection('privado').doc('datos');
    const yaHay = await refPriv.get();

    if (Object.keys(privado).length === 0) {
      console.log(`  ${quien}: nada privado que mover`);
    } else if (yaHay.exists) {
      yaEstaban++;
      console.log(`  ${quien}: su privado ya existe, no se toca`);
    } else {
      console.log(`  ${quien}: → privado/datos  {${Object.keys(privado).join(', ')}}`);
      if (HAZLO) await refPriv.set(privado, { merge: true });
      mudadas++;
    }

    /* ── 2. Los apodos ── */
    const claves = [];
    if (d.username)  claves.push(String(d.username).toLowerCase());
    if (d.shortCode) claves.push(String(d.shortCode).toUpperCase());

    for (const k of claves) {
      const ref = db.collection('apodos').doc(k);
      const hay = await ref.get();
      if (hay.exists) {
        if (hay.data().uid !== uid) {
          /* Dos cuentas con el mismo @usuario. Pasa justamente porque hasta
             hoy nada lo impedía. No se decide por nadie: se avisa. */
          avisos.push(`  ⚠️  "${k}" ya apunta a ${hay.data().uid}, y ${quien} también lo usa`);
        }
        continue;
      }
      console.log(`  ${quien}: apodos/${k} → ${uid.slice(0, 8)}…`);
      if (HAZLO) await ref.set({ uid });
      apodos++;
    }

    /* ── 3. La limpieza, solo si se pide ── */
    /* Solo si su privado EXISTE: nunca se quita nada de un sitio sin que
       esté ya en el otro. El correo es la excepción y por eso se quita
       igual — no se guarda en Firestore a propósito, está en
       Authentication, que es de donde se lee. */
    if (LIMPIAR && yaHay.exists) {
      const fuera = {};
      for (const c of A_QUITAR) if (d[c] !== undefined) fuera[c] = admin.firestore.FieldValue.delete();
      if (Object.keys(fuera).length) {
        console.log(`  ${quien}: se quitan del público  {${Object.keys(fuera).join(', ')}}`);
        if (HAZLO) await doc.ref.update(fuera);
        limpiadas++;
      }
    }
  }

  console.log('\n──────────────────────────────');
  console.log(`  privados creados: ${mudadas}`);
  console.log(`  privados que ya estaban: ${yaEstaban}`);
  console.log(`  apodos creados: ${apodos}`);
  if (LIMPIAR) console.log(`  documentos limpiados: ${limpiadas}`);
  if (avisos.length) {
    console.log('\nCHOQUES DE @USUARIO — míralos antes de publicar las reglas:');
    avisos.forEach(a => console.log(a));
    console.log('\n  Mientras choquen, el segundo no se podrá encontrar por ese nombre.');
    console.log('  Arréglalo cambiándole el @usuario a uno de los dos.');
  }
  if (!HAZLO) console.log('\n  ESTO FUE UN ENSAYO. No se escribió nada. Añade --hazlo.');
  console.log('');
  process.exit(0);
})().catch(e => {
  console.error('\nSe rompió:', e.message);
  process.exit(1);
});

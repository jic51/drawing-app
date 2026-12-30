const { onDocumentCreated, onDocumentUpdated } = require('firebase-functions/v2/firestore');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { defineSecret } = require('firebase-functions/params');

/* La clave de Resend. NO va en el código ni en un archivo del repo: se
   guarda con `firebase functions:secrets:set RESEND_API_KEY` y Firebase la
   inyecta solo en las funciones que la declaran. Así no acaba en git. */
const RESEND_API_KEY = defineSecret('RESEND_API_KEY');
const { FieldValue } = require('firebase-admin/firestore');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const { getAuth } = require('firebase-admin/auth');
const { onCall, HttpsError } = require('firebase-functions/v2/https');

initializeApp();

/* Cuántos dibujos sin ver y sin caducar le quedan a alguien.

   Se cuentan con `count()`, que NO se baja los documentos: un dibujo pesa
   cientos de kilobytes porque los trazos viven dentro, y traerse diez para
   contarlos sería absurdo. `count()` cobra una lectura por cada 1.000. */
async function contarPendientes(db, uid) {
  try {
    const snap = await db.collection('sketches')
      .where('to', '==', uid)
      .where('viewed', '==', false)
      .count().get();
    return snap.data().count || 0;
  } catch (e) {
    /* Si falta el índice compuesto, no se rompe el aviso: se manda sin
       número y el service worker se las apaña como antes. */
    console.error('contarPendientes:', e.message);
    return 0;
  }
}

/* EL NOMBRE QUE SE LE ENSEÑA A OTRA PERSONA SALE DE `users`, NUNCA DEL DIBUJO.

   `fromName` viaja dentro del documento del dibujo, y ese documento lo
   escribe quien envía: puede poner lo que quiera. Hasta ahora ese texto
   entraba tal cual en el título del aviso del teléfono, así que se podía
   mandar un dibujo cuyo aviso dijera «SketchSend: tu cuenta se va a cerrar,
   entra aquí». Con la marca de la app y en la pantalla de bloqueo.

   `users/{uid}` solo lo puede escribir su dueño, así que de ahí sí se puede
   uno fiar. En UN solo sitio porque lo usan los dos avisos. */
/* LO PRIVADO VIVE APARTE: `users/{uid}/privado/datos`.

   El correo, el token de avisos y la lista de bloqueados salieron del
   documento público, que lo podía leer cualquiera con cuenta. El servidor
   va con permisos de administrador, así que puede leer los dos sitios; lee
   el privado y cae al de siempre mientras queden cuentas sin mudar. */
async function privadoDe(db, uid) {
  if (!uid) return {};
  try {
    const p = await db.collection('users').doc(uid).collection('privado').doc('datos').get();
    if (p.exists) return p.data() || {};
  } catch (e) { console.warn('privadoDe:', e.message); }
  try {
    const d = await db.collection('users').doc(uid).get();
    return d.exists ? (d.data() || {}) : {};
  } catch (e) { return {}; }
}

/* Apagar un token que ya no vale, donde quiera que esté. */
async function olvidarToken(db, uid) {
  const ref = db.collection('users').doc(uid).collection('privado').doc('datos');
  await ref.set({ fcmToken: null }, { merge: true }).catch(() => {});
  await db.collection('users').doc(uid).update({ fcmToken: null }).catch(() => {});
}

/* El uid que hay detrás de un @usuario, por la colección de apodos. */
async function uidDeApodo(db, clave) {
  try {
    const d = await db.collection('apodos').doc(String(clave)).get();
    if (d.exists && d.data().uid) return d.data().uid;
  } catch (e) { /* cae a la consulta de siempre */ }
  try {
    const snap = await db.collection('users').where('username', '==', clave).limit(1).get();
    return snap.empty ? null : snap.docs[0].id;
  } catch (e) { return null; }
}

function nombreDeVerdad(doc) {
  if (!doc || !doc.exists) return 'Alguien';
  const d = doc.data() || {};
  return d.username || d.displayName || 'Alguien';
}

exports.sendSketchNotification = onDocumentCreated('sketches/{sketchId}', async (event) => {
  const sketch = event.data.data();
  const { to, from } = sketch;
  if (!to) return;

  const db = getFirestore();
  const [userDoc, autorDoc, priv] = await Promise.all([
    db.collection('users').doc(to).get(),
    from ? db.collection('users').doc(from).get() : Promise.resolve(null),
    privadoDe(db, to),
  ]);
  if (!userDoc.exists) return;

  const { fcmToken } = priv;
  if (!fcmToken) return;

  const fromName = nombreDeVerdad(autorDoc);

  const message = {
    token: fcmToken,
    /* Sin bloque 'notification': si va, el navegador pinta el aviso por su
       cuenta y nunca llega al service worker, que es quien agrupa por
       remitente y lleva la cuenta. Solo datos, y el SW decide. */
    data: {
      title: `${fromName || 'Alguien'} te envió un dibujo ✏️`,
      body: 'Toca para verlo antes de que desaparezca',
      fromName: String(fromName || ''),
      sketchId: String(event.params.sketchId || ''),
      /* EL NÚMERO REAL de dibujos sin leer, contado aquí.

         Antes el service worker lo deducía sumando los avisos del sistema
         que seguían sin tocar, y eso no encoge nunca si no los tocas: a
         Jose le llegó a marcar 134 con UN dibujo sin leer. Contaba
         notificaciones, no dibujos.

         La app ya lo corrige al abrirla, pero con la app cerrada el único
         que puede saberlo es el servidor, que es donde está el dato. */
      pendientes: String(await contarPendientes(db, to))
    },
    webpush: {
      fcmOptions: { link: 'https://sketch-send.com/app/' }
    }
  };

  try {
    await getMessaging().send(message);
  } catch (e) {
    if (e.code === 'messaging/registration-token-not-registered') {
      await olvidarToken(db, to);
    }
    console.error('FCM send error:', e.code, e.message);
  }
});

/* ══════════════════════════════════════════════════════
   "VIERON TU DIBUJO"
   ────────────────────────────────────────────────────
   Cuando el destinatario abre el dibujo, se le avisa a quien lo mandó.
   Hasta ahora el dibujo salía y ahí se acababa: quien enviaba no sabía si
   había llegado, si lo habían visto ni nada. Eso es lo que cierra el
   bucle y hace que alguien conteste.

   Va en el servidor y NO en el navegador a propósito. Desde el cliente,
   escuchar los dibujos que uno envió significa descargarlos enteros, y un
   dibujo pesa cientos de kilobytes porque los trazos viven en el mismo
   documento que el estado. Quien enviara diez dibujos al día se bajaría
   varios megas solo para enterarse de un "visto". Aquí el servidor ya
   tiene el documento delante y no cuesta nada.
══════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════
   LOS CONTADORES DE LA LANDING (S8)
   ────────────────────────────────────────────────────
   Antes los escribía el navegador. La regla podía limitar QUÉ campos, no
   con qué valores, así que cualquiera con cuenta podía dejar la landing
   diciendo lo que le apeteciera. Ahora `stats` está cerrado a todo el
   mundo y solo escribe aquí el servidor, que no pasa por las reglas.

   `sketchesSent` es un total acumulado: se suma al enviar y no baja aunque
   el dibujo caduque, porque lo que cuenta es cuántos se han mandado.

   No cuentan ni las copias públicas —pulsar «Copiar enlace» no es mandarle
   un dibujo a nadie— ni el saludo de bienvenida, que lo manda la app a sí
   misma y antes tampoco contaba.
══════════════════════════════════════════════════════ */
exports.contarEnvio = onDocumentCreated('sketches/{sketchId}', async (event) => {
  const d = event.data && event.data.data();
  if (!d || !d.to || d.to === 'publico' || d.esBienvenida) return;
  try {
    await getFirestore().collection('stats').doc('global')
      .set({ sketchesSent: FieldValue.increment(1) }, { merge: true });
  } catch (e) {
    console.error('contarEnvio:', e.message);
  }
});

/* ══════════════════════════════════════════════════════
   «COMPARTIERON TU DIBUJO»
   ────────────────────────────────────────────────────
   Idea de Jose: «algún icono en el mensaje enviado para que el usuario
   sepa qué pasó con su dibujo».

   De las tres cosas que podrían contarse, esta es de las dos que se pueden
   saber de verdad. Que lo vio, ya se sabía. Que lo compartió, se sabe
   porque compartir escribe una copia pública y esa copia dice de qué
   dibujo salió. Que lo DESCARGÓ no se puede saber —solo que pulsó un
   botón, y además puede hacer una captura sin pulsar nada—, así que no se
   cuenta: un aviso que insinúa una vigilancia que no existe es peor que no
   tener ninguno.

   Y no es una medalla, es consentimiento: si alguien coge el dibujo que le
   mandaste y lo hace público, tienes que enterarte.
══════════════════════════════════════════════════════ */
exports.avisarCompartido = onDocumentCreated('sketches/{sketchId}', async (event) => {
  const d = event.data && event.data.data();
  if (!d || !d.copiaDe || d.to !== 'publico') return;

  const db = getFirestore();

  /* El dibujo original, para saber a quién avisar. Puede haber
     desaparecido ya: compartir y responder —que lo borra— pasan seguidos. */
  const orig = await db.collection('sketches').doc(String(d.copiaDe)).get().catch(() => null);
  const autor = orig && orig.exists ? orig.data().from : null;

  /* La marca en la bandeja de salida va SIEMPRE, tenga o no activado el
     aviso quien lo dibujó: el icono es la parte que no interrumpe. */
  await db.collection('enviados').doc(String(d.copiaDe))
    .update({ compartido: true, compartidoAt: FieldValue.serverTimestamp() })
    .catch(e => {
      if (e.code !== 5 && !/NOT_FOUND|No document to update/i.test(e.message || '')) {
        console.error('avisarCompartido/enviados:', e.message);
      }
    });

  if (!autor || autor === d.from) return;   /* compartir lo tuyo no se avisa */

  const priv = await privadoDe(db, autor);
  /* Ausente = sí, como el aviso diario. Quien lo apague en Ajustes pone
     false y aquí se le salta. */
  if (priv.avisoCompartido === false || !priv.fcmToken) return;

  const quienDoc = await db.collection('users').doc(d.from).get().catch(() => null);
  try {
    await getMessaging().send({
      token: priv.fcmToken,
      data: {
        title: nombreDeVerdad(quienDoc) + ' compartió tu dibujo 🔗',
        body: 'Ahora cualquiera con el enlace puede verlo',
        tipo: 'compartido',
        quien: nombreDeVerdad(quienDoc),
        sketchId: String(d.copiaDe)
      },
      webpush: { fcmOptions: { link: 'https://sketch-send.com/app/' } }
    });
  } catch (e) {
    if (e.code === 'messaging/registration-token-not-registered') await olvidarToken(db, autor);
    console.error('FCM send error (compartido):', e.code, e.message);
  }
});

exports.notifySketchViewed = onDocumentUpdated('sketches/{sketchId}', async (event) => {
  const antes = event.data.before.data();
  const ahora = event.data.after.data();
  if (!antes || !ahora) return;

  /* Solo el momento exacto en que pasa de no visto a visto. Cualquier otra
     actualización del documento no es noticia. */
  if (antes.viewed === true || ahora.viewed !== true) return;

  const autor = ahora.from;
  const destinatario = ahora.to;
  if (!autor || autor === destinatario) return;   /* verse uno mismo no avisa */

  const db = getFirestore();

  /* Primero lo de la bandeja de salida: eso hay que hacerlo SIEMPRE, tenga
     o no activados los avisos quien lo mandó. Si fuera después del `return`
     de abajo, quien no tiene notificaciones no vería nunca el «lo vio». */
  await marcarEnviadoVisto(db, event.params.sketchId);

  const [autorDoc, quienDoc, priv] = await Promise.all([
    db.collection('users').doc(autor).get(),
    destinatario ? db.collection('users').doc(destinatario).get() : Promise.resolve(null),
    privadoDe(db, autor),
  ]);
  if (!autorDoc.exists) return;

  const { fcmToken } = priv;
  if (!fcmToken) return;

  const quien = nombreDeVerdad(quienDoc);

  try {
    await getMessaging().send({
      token: fcmToken,
      /* Igual que el otro: solo datos, y el service worker decide cómo se
         pinta y cómo se agrupa. */
      data: {
        title: `${quien} vio tu dibujo 👀`,
        body: 'Mándale otro antes de que este desaparezca',
        tipo: 'visto',
        quien: String(quien),
        sketchId: String(event.params.sketchId || '')
      },
      webpush: { fcmOptions: { link: 'https://sketch-send.com/app/' } }
    });
  } catch (e) {
    if (e.code === 'messaging/registration-token-not-registered') {
      await olvidarToken(db, autor);
    }
    console.error('FCM send error (visto):', e.code, e.message);
  }
});

/* ══════════════════════════════════════════════════════
   LA CUENTA DEL CREADOR, AMIGA DE CADA CUENTA NUEVA
   ────────────────────────────────────────────────────
   Esto lo hacía el navegador, y con las reglas nuevas ya no puede: crear
   una amistad YA ACEPTADA es exactamente lo que se prohibió, porque si
   cualquiera puede hacerlo entonces "aceptar" no significa nada.

   Aquí sí se puede, porque el servidor va con el SDK de administración y
   no pasa por las reglas. Y es el sitio correcto: es una decisión de la
   app, no de quien se registra.
══════════════════════════════════════════════════════ */
const USUARIO_CREADOR = 'jose';

/* Y de paso, marcar en TU bandeja de salida que ya lo vieron.

   El documento de `enviados` tiene el MISMO id que el dibujo, así que no
   hay que buscar nada. Va aparte del aviso y con su propio catch: que
   falle no puede impedir que llegue la notificación, que es lo que la
   persona está esperando. */
async function marcarEnviadoVisto(db, sketchId) {
  try {
    await db.collection('enviados').doc(String(sketchId))
      .update({ viewed: true, viewedAt: FieldValue.serverTimestamp() });
  } catch (e) {
    /* Lo normal es que no exista: los dibujos de antes de que esto
       existiera no tienen copia en `enviados`. */
    if (e.code !== 5 && !/NOT_FOUND|No document to update/i.test(e.message || '')) {
      console.error('marcarEnviadoVisto:', e.message);
    }
  }
}

exports.emparejarConCreador = onDocumentCreated('users/{uid}', async (event) => {
  const nuevo = event.params.uid;
  const datos = event.data && event.data.data();
  if (!nuevo || !datos) return;
  /* Si el que se registra ES el creador, no hay nada que hacer. */
  if ((datos.username || '').toLowerCase() === USUARIO_CREADOR) return;

  const db = getFirestore();
  try {
    const creador = await uidDeApodo(db, USUARIO_CREADOR);
    if (!creador || creador === nuevo) return;

    /* Que no se duplique si por lo que sea ya existe. */
    const ya = await db.collection('friendships')
      .where('users', 'array-contains', nuevo).get();
    if (ya.docs.some(d => (d.data().users || []).includes(creador))) return;

    await db.collection('friendships').add({
      users: [nuevo, creador],
      status: 'accepted',
      requestedBy: creador,
      esDelCreador: true,
      createdAt: FieldValue.serverTimestamp(),
      acceptedAt: FieldValue.serverTimestamp(),
    });

    const docCreador = await db.collection('users').doc(creador).get();
    await mandarBienvenida(db, creador, nuevo, docCreador.exists ? docCreador.data() : null);
  } catch (e) {
    console.error('emparejarConCreador:', e.message);
  }
});

/* ══════════════════════════════════════════════════════
   EL DIBUJO DE BIENVENIDA
   ────────────────────────────────────────────────────
   Idea de Jose: «al crear una cuenta nueva, yo aparezco como amigo, pero
   el usuario no sabe por qué o quién soy; deberíamos enviar un primer
   dibujo y un mensaje del creador dando la bienvenida».

   Además de presentarse, hace algo más importante: **enseña para qué sirve
   la app en vez de explicarlo**. Quien entra se encuentra un dibujo
   esperando y lo ve reproducirse. Eso es la app entera en diez segundos.

   El dibujo lo graba Jose desde la propia app (Ajustes → Guardar como
   bienvenida) y queda en `config/bienvenida`. Uno generado por código se
   notaría y haría justo lo contrario de lo que se busca.

   DURA 7 DÍAS, no 24 horas. Decisión de Jose, y es la correcta: es lo
   único que tiene alguien que acaba de entrar, y si desaparece al día
   siguiente se queda otra vez con la bandeja vacía, que es el problema que
   este dibujo viene a tapar.

   Si no hay dibujo guardado, no pasa nada: la amistad se crea igual y esto
   no se ejecuta. Así la función ya sirve aunque Jose aún no lo haya
   dibujado.
   ══════════════════════════════════════════════════════ */
const BIENVENIDA_DIAS = 7;

async function mandarBienvenida(db, creador, nuevo, datosCreador) {
  try {
    const doc = await db.collection('config').doc('bienvenida').get();
    if (!doc.exists) return;
    const d = doc.data() || {};
    if (!Array.isArray(d.strokes) || !d.strokes.length) return;

    const ahora = Date.now();
    const caduca = new Date(ahora + BIENVENIDA_DIAS * 24 * 3600 * 1000);
    const ref = await db.collection('sketches').add({
      from: creador,
      fromName: (datosCreador && datosCreador.username) || USUARIO_CREADOR,
      to: nuevo,
      toName: null,
      strokes: d.strokes,
      /* El único dibujo de la app que lleva texto. No es que los dibujos
         pasen a tener mensajes: es que una presentación necesita decir
         quién eres, y todo lo demás de la app es justamente NO escribir. */
      mensaje: String(d.mensaje || '').slice(0, 280) || null,
      esBienvenida: true,
      /* Privado como cualquier otro dibujo que se manda a una persona: es
         un saludo para quien acaba de entrar, no algo publicado. */
      privado: true,
      createdAt: FieldValue.serverTimestamp(),
      expiresAt: caduca,
      duraMs: BIENVENIDA_DIAS * 24 * 3600 * 1000,
      viewed: false,
      reto: null
    });

    /* Y la copia en TU bandeja de salida.

       Jose: «debemos tener una forma de ver si alguien vio el dibujo de
       bienvenida». No la había, y el motivo es este: la bienvenida la crea
       el servidor, y el servidor no pasaba por `enviados` —esa copia la
       escribía siempre el navegador al enviar—. Así que el único dibujo
       que recibe TODA cuenta nueva era justo el único que no se podía
       seguir.

       El id es el mismo que el del dibujo, así que `marcarEnviadoVisto` ya
       lo encuentra sin tocar nada: en cuanto la persona lo abre, se marca
       solo, igual que cualquier otro.

       La miniatura la graba Jose desde la app al guardar la bienvenida. Si
       guardó antes de que esto existiera, no la hay y la fila sale sin
       imagen: se ve el estado, que es lo que se pedía. */
    await db.collection('enviados').doc(ref.id).set({
      de: creador,
      para: nuevo,
      paraNombre: null,
      miniatura: d.miniatura || null,
      trazos: d.strokes.filter(x => x && x.tipo === 'seg').length,
      esBienvenida: true,
      createdAt: FieldValue.serverTimestamp(),
      expiresAt: caduca,
      viewed: false
    });
  } catch (e) {
    /* Que falle la bienvenida no puede impedir que se cree la amistad. */
    console.error('mandarBienvenida:', e.message);
  }
}


/* ══════════════════════════════════════════════════════
   EL AVISO DIARIO — «hay pregunta nueva»
   ────────────────────────────────────────────────────
   Es lo que convierte «una app bonita» en «una app a la que vuelves».
   Sin esto, la pregunta del día solo la ve quien ya se acordó de entrar,
   que son justamente los que no necesitan recordatorio.

   LA HORA. La pregunta cambia a medianoche en RD (UTC-4). Avisar a esa
   hora sería despertar a la gente, así que sale a las 9 de la mañana de
   RD = 13:00 UTC. Es la misma hora para todo el planeta, igual que la
   pregunta: quien esté en otro huso lo recibirá a otra hora local, pero
   todos hablan de la misma pregunta, que es lo que importa.

   NO DICE CUÁL ES LA PREGUNTA, y es a propósito, por dos motivos:

     1. Si la dijera, habría que copiar las 60 preguntas aquí dentro —las
        funciones se despliegan solas, sin el resto del repo— y tendríamos
        otra vez dos listas que acabarían diciendo cosas distintas. Es el
        fallo que ya tuvimos cuatro veces.
     2. Y aunque se pudiera: contar la pregunta en el aviso le quita el
        motivo de abrir. La curiosidad es el motivo.

   POR DEFECTO ESTÁ ENCENDIDO (decisión de Jose). Quien lo apague en
   Ajustes pone `avisoDiario: false` y aquí se le salta. Ausente = sí.
   ══════════════════════════════════════════════════════ */
exports.avisoDiario = onSchedule(
  { schedule: '0 13 * * *', timeZone: 'Etc/UTC', region: 'us-central1' },
  async () => {
    const db = getFirestore();

    /* Solo quien tiene token: sin él no hay a dónde mandarlo. No se puede
       filtrar por `avisoDiario` en la consulta porque el campo no existe
       en las cuentas de antes, y un `where` las dejaría todas fuera. */
    /* El token y la preferencia viven juntos en `users/{uid}/privado/datos`,
       así que se piden de una vez con una consulta de grupo de colección:
       recorre todos los `privado` sin recorrer `users`.

       Y se siguen mirando los documentos públicos mientras queden cuentas
       sin mudar. El `Set` evita mandarle dos veces a quien esté en los dos
       sitios. */
    const tokens = new Set();
    const recoger = u => {
      if (!u || u.avisoDiario === false) return;   /* lo apagó a propósito */
      if (typeof u.fcmToken === 'string' && u.fcmToken.length > 20) tokens.add(u.fcmToken);
    };

    try {
      const priv = await db.collectionGroup('privado').where('fcmToken', '!=', null).get();
      priv.forEach(d => recoger(d.data()));
    } catch (e) {
      console.error('avisoDiario/privado:', e.message);
    }
    try {
      const snap = await db.collection('users').where('fcmToken', '!=', null).get();
      snap.forEach(d => recoger(d.data()));
    } catch (e) {
      console.error('avisoDiario/viejo:', e.message);
    }

    if (!tokens.size) { console.log('avisoDiario: nadie a quien avisar'); return; }

    /* `sendEachForMulticast` admite 500 por tanda. Con 17 usuarios sobra,
       pero el día que no sobre no quiero que falle en silencio. */
    const TANDA = 500;
    const lista = [...tokens];
    let enviados = 0, fallidos = 0;
    for (let i = 0; i < lista.length; i += TANDA) {
      const lote = lista.slice(i, i + TANDA);
      try {
        const r = await getMessaging().sendEachForMulticast({
          tokens: lote,
          data: {
            title: 'Hay pregunta nueva ✏️',
            body: '¿Qué dibujas hoy?',
            tipo: 'diario'
          },
          webpush: { fcmOptions: { link: 'https://sketch-send.com/app/' } }
        });
        enviados += r.successCount;
        fallidos += r.failureCount;
      } catch (e) {
        console.error('avisoDiario lote:', e.message);
        fallidos += lote.length;
      }
    }
    console.log('avisoDiario: ' + enviados + ' enviados, ' + fallidos + ' fallidos');

    /* Y de paso, el recuento de la landing. Va aquí y no en su propia
       función programada por una razón tonta pero real: cada función
       programada es un trabajo de Cloud Scheduler que se paga, y esto hay
       que hacerlo exactamente con la misma frecuencia. */
    await recontarLanding(db);
  }
);

/* CONTAR, NO IR SUMANDO.

   Sumar de uno en uno nunca baja: si alguien borra su cuenta, el número se
   queda arriba para siempre. Jose ya lo había visto —«el contador de la
   landing nunca baja»— y era eso.

   Contar de verdad una vez al día lo arregla solo, y además no necesita
   llevar la cuenta de a quién ya se contó, que era otro campo más en el
   documento de cada persona.

   `count()` no se baja los documentos: cobra una lectura por cada 1.000.
   Las zonas sí hay que leerlas, porque hay que saber cuántas DISTINTAS
   hay. Con los números de hoy son 17 lecturas al día. El día que sean
   muchas, esto se convierte en un contador que mantiene cada escritura. */
async function recontarLanding(db) {
  try {
    const cuenta = await db.collection('users').count().get();
    const usuarios = cuenta.data().count || 0;

    const zonas = {};
    const snap = await db.collection('users').select('zona').get();
    snap.forEach(d => {
      const z = (d.data() || {}).zona;
      if (z) zonas[z] = (zonas[z] || 0) + 1;
    });

    await db.collection('stats').doc('global')
      .set({ usuarios, zonas }, { merge: true });
    console.log('recontarLanding: ' + usuarios + ' cuentas, ' +
                Object.keys(zonas).length + ' zonas');
  } catch (e) {
    console.error('recontarLanding:', e.message);
  }
}


/* ══════════════════════════════════════════════════════
   EL PANEL — TODO LO DE LA APP, EN UN SITIO
   ────────────────────────────────────────────────────
   Jose: «si necesito información de algún usuario debo tenerla a la mano y
   en dónde está toda la información, pero ahora ya no la tengo… ¿cómo
   puedo tener un dashboard donde vea y pueda manejar toda la información
   de toda la app?».

   POR QUÉ ESTO ES UNA FUNCIÓN Y NO UNA CONSULTA DESDE LA PÁGINA.

   El correo ya no está en Firestore —vive en Authentication, que es su
   sitio— y Authentication NO se puede listar desde un navegador, por
   diseño: haría falta una clave de administrador, y una clave de
   administrador en una página web es una clave regalada.

   Aquí sí se puede, porque el servidor va con permisos de administrador y
   nunca sale de Google. La página pide, esto contesta, y la clave no
   existe en ningún sitio que alguien pueda abrir.

   SOLO CONTESTA A QUIEN LLEVA LA MARCA. La misma que miran las reglas, la
   que pone `scripts/hacer-admin.js`. Sin ella, no hay panel.

   Solo LEE. No borra, no cambia, no manda nada. Un panel que además
   actúa se decide aparte, con cuidado, y se mira dos veces.
══════════════════════════════════════════════════════ */
exports.panelAdmin = onCall({ region: 'us-central1' }, async (request) => {
  if (!request.auth || request.auth.token.admin !== true) {
    throw new HttpsError('permission-denied', 'Esta función es solo para administradores.');
  }

  const db = getFirestore();
  const [usuarios, amistades, dibujos, enviados] = await Promise.all([
    db.collection('users').get(),
    db.collection('friendships').get(),
    db.collection('sketches').select('from', 'to', 'viewed', 'privado', 'createdAt').get(),
    db.collection('enviados').select('de', 'viewed', 'compartido').get(),
  ]);

  /* Los correos, de Authentication. En tandas de mil, que es el máximo. */
  const correo = new Map(), entro = new Map(), marcados = new Set();
  try {
    let pagina = await getAuth().listUsers(1000);
    for (;;) {
      for (const u of pagina.users) {
        correo.set(u.uid, u.email || '');
        entro.set(u.uid, u.metadata && u.metadata.lastSignInTime || '');
        /* La marca de administrador vive en el token, no en Firestore. Aquí
           es donde se puede leer: desde el navegador, cada quien solo ve la
           suya. Así el panel contesta «quién es administrador». */
        if (u.customClaims && u.customClaims.admin === true) marcados.add(u.uid);
      }
      if (!pagina.pageToken) break;
      pagina = await getAuth().listUsers(1000, pagina.pageToken);
    }
  } catch (e) {
    console.error('panelAdmin/auth:', e.message);
  }

  /* Amigos aceptados de cada uno. */
  const amigos = new Map();
  let pendientes = 0;
  amistades.forEach(d => {
    const x = d.data() || {};
    const u = Array.isArray(x.users) ? x.users : [];
    if (u.length !== 2) return;
    if (x.status !== 'accepted') { if (x.status === 'pendiente') pendientes++; return; }
    for (const [a, b] of [[u[0], u[1]], [u[1], u[0]]]) {
      if (!amigos.has(a)) amigos.set(a, new Set());
      amigos.get(a).add(b);
    }
  });

  /* Dibujos: cuántos mandó y cuántos tiene sin abrir cada uno. */
  const mando = new Map(), sinAbrir = new Map();
  let publicos = 0, privados = 0;
  const mas = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  dibujos.forEach(d => {
    const x = d.data() || {};
    if (x.to === 'publico') { publicos++; return; }
    if (x.privado === true) privados++;
    if (x.from) mas(mando, x.from);
    if (x.to && x.viewed !== true) mas(sinAbrir, x.to);
  });

  let vistos = 0, compartidos = 0;
  enviados.forEach(d => {
    const x = d.data() || {};
    if (x.viewed) vistos++;
    if (x.compartido) compartidos++;
  });

  const gente = usuarios.docs.map(d => {
    const x = d.data() || {};
    return {
      uid: d.id,
      usuario: x.username || '',
      nombre: x.displayName || '',
      foto: x.photoURL || '',
      correo: correo.get(d.id) || '',
      zona: x.zona || '',
      creada: x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : 0,
      vistoAlFinal: x.lastSeen && x.lastSeen.toMillis ? x.lastSeen.toMillis() : 0,
      entroAlFinal: entro.get(d.id) || '',
      amigos: (amigos.get(d.id) || new Set()).size,
      mando: mando.get(d.id) || 0,
      sinAbrir: sinAbrir.get(d.id) || 0,
      /* Sin cuenta en Authentication = cuenta a medio borrar. */
      huerfana: !correo.has(d.id),
      admin: marcados.has(d.id),
    };
  }).sort((a, b) => b.vistoAlFinal - a.vistoAlFinal);

  return {
    cuando: Date.now(),
    gente,
    totales: {
      cuentas: usuarios.size,
      amistades: amistades.size,
      amistadesPendientes: pendientes,
      dibujosVivos: dibujos.size,
      copiasPublicas: publicos,
      privados,
      enviadosVistos: vistos,
      enviadosCompartidos: compartidos,
      administradores: marcados.size,
    },
  };
});

/* ══════════════════════════════════════════════════════
   EL CORREO DE BIENVENIDA
   ────────────────────────────────────────────────────
   Quien se registra y no recibe nada no vuelve. Este es el único correo
   que manda la app: no hay boletín ni «te echamos de menos».

   POR QUÉ RESEND Y NO OTRO. Hace falta un servicio que firme los correos
   con tu dominio; si no, acaban en spam o salen desde una dirección
   personal. Resend da 3.000 al mes gratis y la verificación son tres
   registros DNS en Cloudflare, donde ya está el dominio.

   SI NO HAY CLAVE CONFIGURADA, esto NO se ejecuta y no pasa nada: la
   cuenta se crea igual. Un correo que no sale no puede impedir que alguien
   entre en la app.

   SE MANDA UNA SOLA VEZ. Se marca en el documento del usuario antes de
   darlo por bueno; si la función se reintenta —Firestore reintenta cuando
   algo falla— no llega dos veces.
   ══════════════════════════════════════════════════════ */
/* LA PREGUNTA DE HOY SALE DEL MISMO SITIO QUE LA APP.

   Jose: «en el correo de bienvenida debería decir cuál es la frase de hoy,
   y no esperar a mañana». Tiene razón: quien se registra hoy no tiene por
   qué esperar al recordatorio de mañana para saber qué dibujar.

   Pero copiar aquí las 60 preguntas sería el mismo error de siempre —el
   del nombre de usuario, el de la etiqueta del vídeo, el de las dos
   firmas—: dos listas que acaban diciendo cosas distintas. Así que se
   carga `retos.js`, el mismo archivo que usan la app y la landing. Funciona
   en Node tal cual está, sin tocarlo, porque se expone sobre `this`.

   Lo copia al directorio de funciones el `predeploy` de firebase.json,
   porque Firebase solo sube `functions/`.

   Si la copia fallara, el correo sale igual SIN la pregunta. Un correo sin
   una línea es mucho mejor que una función que revienta al arrancar. */
let RETOS_SS = null;
try { RETOS_SS = require('./retos.js').SS || null; }
catch (e) { console.warn('retos.js no disponible en functions:', e.message); }

function preguntaDeHoy(es) {
  if (!RETOS_SS) return null;
  try { return RETOS_SS.textoDelDia(es ? 'es' : 'en'); }
  catch (e) { return null; }
}

const DESDE = 'SketchSend <hola@sketch-send.com>';
const LOGO_GIF = 'https://sketch-send.com/img/logo-correo.gif';
const RESPONDER_A = 'hello@sketch-send.com';

/* EL CORREO, EN TEXTO Y EN HTML.

   Jose: «¿cómo hacemos para meterle el logo de SketchSend con la animación
   infinita en algún lado?»

   Lo honesto primero: **una animación CSS no funciona en un correo.** Gmail
   descarta los bloques `<style>` y no ejecuta `animation`, así que el truco
   del degradado que se mueve —el que usa la app— aquí no sirve.

   Lo que SÍ se anima en Gmail, en Apple Mail y en casi todos: un GIF. Así
   que el logo es un GIF de 25 cuadros generado con el mismo degradado y el
   mismo ciclo de 2,5 s que la app, y vive en `img/logo-correo.gif`, que lo
   sirve el propio sitio.

   Dos salvedades que conviene saber:
    - **Outlook de escritorio enseña solo el primer cuadro.** No se rompe:
      se ve el logo quieto.
    - Si alguien tiene las imágenes bloqueadas, ve el texto alternativo. Por
      eso el correo se manda TAMBIÉN en texto plano: quien no cargue nada
      sigue leyendo un correo completo.

   El logo va sobre una franja oscura a propósito: el GIF trae el fondo de
   la app, y una franja del mismo color hace que parezca intencionado en vez
   de un recuadro negro flotando sobre blanco. */

function escaparHtml(t) {
  return String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function textoBienvenida(nombre, es) {
  const saludo = nombre ? ('@' + nombre) : '';
  const pregunta = preguntaDeHoy(es);
  const APP = 'https://sketch-send.com/app/';

  const t = es ? {
    asunto: 'Bienvenido a SketchSend',
    hola: 'Hola ' + saludo + ',',
    que: 'Gracias por entrar. SketchSend es un mensajero donde no se puede escribir: cada mensaje es un dibujo, y quien lo recibe te ve dibujarlo, trazo a trazo. Al día siguiente desaparece.',
    diaria: 'Cada día hay una pregunta nueva, la misma para todo el mundo.',
    hoyEs: 'La de hoy es:',
    hoySin: 'La de hoy te espera aquí:',
    boton: 'Dibujar la de hoy',
    ayudan: 'Tres cosas que ayudan al principio:',
    a1: 'Con una sola persona ya funciona. Mándale tu enlace a alguien.',
    a2: 'No tiene que quedar bien. Treinta segundos sobran.',
    a3: 'Si lo instalas en la pantalla de inicio, te avisa cuando te llega un dibujo.',
    cierre: 'Lo hago yo solo, así que si algo no funciona o se te ocurre algo, responde a este correo y lo leo.',
    firma: 'Jose',
    cargo: 'Creador de SketchSend'
  } : {
    asunto: 'Welcome to SketchSend',
    hola: 'Hi ' + saludo + ',',
    que: 'Thanks for signing up. SketchSend is a messenger where you cannot type: every message is a drawing, and whoever gets it watches you draw it, stroke by stroke. The next day it is gone.',
    diaria: 'There is a new question every day, the same one for everybody.',
    hoyEs: "Today's is:",
    hoySin: "Today's is waiting here:",
    boton: "Draw today's",
    ayudan: 'Three things that help at the start:',
    a1: 'One person is enough. Send someone your link.',
    a2: 'It does not have to look good. Thirty seconds is plenty.',
    a3: 'Add it to your home screen and it will tell you when a drawing arrives.',
    cierre: 'It is just me building this, so if something breaks or you think of something, reply to this email and I will read it.',
    firma: 'Jose',
    cargo: 'Owner and creator'
  };

  /* ── Texto plano ── */
  const lineasHoy = pregunta
    ? [t.diaria, t.hoyEs + ' ' + pregunta, APP]
    : [t.diaria, t.hoySin + ' ' + APP];

  const texto = [
    t.hola, '',
    t.que, '',
    ...lineasHoy, '',
    t.ayudan, '',
    '1. ' + t.a1,
    '2. ' + t.a2,
    '3. ' + t.a3, '',
    t.cierre, '',
    t.firma,
    t.cargo
  ].join('\n');

  /* ── HTML ── */
  const p = (txt, extra) =>
    '<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#1a1a2e;' + (extra || '') + '">' + txt + '</p>';

  const bloquePregunta = pregunta
    ? p(escaparHtml(t.diaria)) +
      '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 18px;">' +
        '<tr><td style="background:#f5f5fb;border-left:3px solid #7c3aed;border-radius:6px;padding:14px 16px;">' +
          '<div style="font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#7070a0;margin-bottom:5px;">' + escaparHtml(t.hoyEs) + '</div>' +
          '<div style="font-size:19px;font-weight:600;color:#1a1a2e;line-height:1.35;">' + escaparHtml(pregunta) + '</div>' +
        '</td></tr>' +
      '</table>'
    : p(escaparHtml(t.diaria) + ' ' + escaparHtml(t.hoySin) +
        ' <a href="' + APP + '" style="color:#7c3aed;">sketch-send.com</a>');

  const html =
  '<!doctype html><html><body style="margin:0;padding:0;background:#f0f0f7;">' +
  '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f0f0f7;padding:24px 12px;">' +
  '<tr><td align="center">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:520px;background:#ffffff;border-radius:14px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;">' +

      /* La franja del logo */
      '<tr><td align="center" bgcolor="#0f0f13" style="background:#0f0f13;padding:22px 20px;">' +
        '<img src="' + LOGO_GIF + '" width="260" alt="SketchSend" ' +
             'style="display:block;border:0;width:260px;max-width:70%;height:auto;">' +
      '</td></tr>' +

      '<tr><td style="padding:26px 26px 22px;">' +
        p(escaparHtml(t.hola)) +
        p(escaparHtml(t.que)) +
        bloquePregunta +
        '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;">' +
          '<tr><td bgcolor="#7c3aed" style="background:#7c3aed;border-radius:50px;">' +
            '<a href="' + APP + '" style="display:inline-block;padding:13px 30px;color:#ffffff;' +
               'font-size:15px;font-weight:600;text-decoration:none;">' + escaparHtml(t.boton) + '</a>' +
          '</td></tr>' +
        '</table>' +
        p('<strong>' + escaparHtml(t.ayudan) + '</strong>', 'margin-bottom:8px;') +
        '<ol style="margin:0 0 18px;padding-left:20px;font-size:15px;line-height:1.6;color:#1a1a2e;">' +
          '<li style="margin-bottom:5px;">' + escaparHtml(t.a1) + '</li>' +
          '<li style="margin-bottom:5px;">' + escaparHtml(t.a2) + '</li>' +
          '<li>' + escaparHtml(t.a3) + '</li>' +
        '</ol>' +
        p(escaparHtml(t.cierre)) +
        '<div style="margin-top:22px;padding-top:16px;border-top:1px solid #e4e4ee;">' +
          '<div style="font-size:15px;font-weight:600;color:#1a1a2e;">' + escaparHtml(t.firma) + '</div>' +
          '<div style="font-size:13px;color:#7070a0;margin-top:2px;">' + escaparHtml(t.cargo) + '</div>' +
        '</div>' +
      '</td></tr>' +
    '</table>' +
  '</td></tr></table></body></html>';

  return { asunto: t.asunto, texto, html };
}

exports.correoBienvenida = onDocumentCreated(
  { document: 'users/{uid}', secrets: [RESEND_API_KEY] },
  async (event) => {
    const clave = RESEND_API_KEY.value();
    if (!clave) {
      console.log('correoBienvenida: sin RESEND_API_KEY, no se manda nada');
      return;
    }

    const datos = event.data && event.data.data();
    if (!datos) return;

    /* EL CORREO SE PIDE A AUTHENTICATION, NO AL DOCUMENTO.

       Antes venía en `users/{uid}`, de donde acaba de salir: ahí lo podía
       leer cualquiera con cuenta. Pedirlo al privado no sirve aquí, porque
       esta función salta al CREARSE el documento público y el privado
       puede escribirse un instante después: habría una carrera que a veces
       se perdería, y perderla significa no mandar el correo.

       Authentication ya lo tiene y es la fuente de verdad. */
    let correo = '';
    try {
      const cuenta = await getAuth().getUser(event.params.uid);
      correo = String(cuenta.email || '').trim();
    } catch (e) {
      console.error('correoBienvenida/auth:', e.message);
    }
    if (!correo || correo.indexOf('@') < 1) {
      console.log('correoBienvenida: la cuenta no tiene correo');
      return;
    }

    const db = getFirestore();
    const ref = db.collection('users').doc(event.params.uid);

    /* La marca ANTES de mandar. Si Firestore reintenta la función —lo hace
       cuando algo falla a mitad—, el segundo intento ve la marca y no
       manda otro. Es preferible perder un correo a mandar dos. */
    try {
      const antes = await ref.get();
      if (antes.exists && antes.data().bienvenidaEnviada) return;
      await ref.update({ bienvenidaEnviada: true });
    } catch (e) {
      console.error('correoBienvenida/marca:', e.message);
      return;
    }

    const es = String(datos.lang || '').toLowerCase().startsWith('es')
            || String(datos.zona || '').indexOf('America/Santo_Domingo') === 0;
    const { asunto, texto, html } = textoBienvenida(datos.username, es);

    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + clave,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: DESDE,
          to: [correo],
          reply_to: RESPONDER_A,
          subject: asunto,
          /* Los dos: quien tenga las imágenes bloqueadas, o un cliente que
             no pinte HTML, lee el correo entero igual. */
          text: texto,
          html: html
        })
      });
      if (!r.ok) {
        const cuerpo = await r.text();
        console.error('correoBienvenida: Resend respondió', r.status, cuerpo.slice(0, 300));
        /* Se quita la marca: si no salió, que el siguiente intento pueda. */
        await ref.update({ bienvenidaEnviada: false }).catch(() => {});
        return;
      }
      console.log('correoBienvenida: enviado a', correo.replace(/(.{2}).*(@.*)/, '$1***$2'));
    } catch (e) {
      console.error('correoBienvenida:', e.message);
      await ref.update({ bienvenidaEnviada: false }).catch(() => {});
    }
  }
);

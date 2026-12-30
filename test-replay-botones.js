/* Los botones DENTRO del replay (R-a), y compartir un dibujo recibido.
 *
 * Jose: «no hay botón de compartir un mensaje que me llegó, ¿quedamos en
 * que no lo haríamos?». No: era la otra mitad de la entrega 2. Al quitar el
 * enlace de las tarjetas de la bandeja (F1) y no poner nada dentro, un
 * dibujo recibido se quedó sin ninguna forma de compartirse.
 *
 * Y había un motivo por el que las dos piezas iban juntas: el replay no
 * tenía ni un botón, y CUALQUIER toque lo cerraba Y BORRABA el dibujo de
 * Firestore. Un botón de compartir ahí dentro se habría borrado a sí mismo
 * el dibujo antes de compartirlo.
 *
 * Lo que vigila esta prueba:
 *
 *   R-a   Tocar un botón NO cierra el replay ni borra el dibujo.
 *         Tocar el dibujo sí: eso sigue siendo responder.
 *   ✕     Cerrar no borra y no te mete en modo respuesta.
 *   🔗    Compartir hace una COPIA pública —no reparte el id de tu
 *         bandeja, que se borra al responder— y con el nombre de quien
 *         DIBUJÓ, no el tuyo.
 *
 * Ejecutar:  node test-replay-botones.js    (o NAVEGADOR=webkit node ...)
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const fs = require('fs');
const path = require('path');
const { servir, erroresDeLaApp } = require('./test-server');
const APP = fs.readFileSync(path.join(__dirname, 'app/sketchsendv14.html'), 'utf8');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

/* Un dibujo recibido de mentira, con los campos que mira el replay. */
const MSG = `{
  id: 'recibido1', sender: 'ana', senderId: 'u-ana',
  strokes: [{ tipo:'inicio', origW:400, origH:700, sid:1, t:1 },
            { tipo:'seg', sid:1, t:2, de:{x:10,y:10}, a:{x:90,y:90}, color:'#fff', gw:5 }],
  expiresAt: Date.now() + 3600000, viewed: false
}`;

/* Firebase de mentira: anota lo que se escribe y lo que se borra, sin red. */
const FALSO = `
  window.__escritos = []; window.__borrados = []; window.__n = 0;
  (0, eval)("auth = { currentUser: { uid: 'u-yo', displayName: 'Jose' } };"
    + "db = { collection: function(){ return {"
    + "  add: function(d){ window.__escritos.push(d);"
    + "       return Promise.resolve({ id: 'COPIA' + (++window.__n) }); },"
    + "  doc: function(id){ return { delete: function(){ window.__borrados.push(id);"
    + "       return Promise.resolve(); }, update: function(){ return Promise.resolve(); },"
    + "       set: function(){ return Promise.resolve(); } }; } }; } };");
  if (!window.firebase) window.firebase = {};
  if (!firebase.firestore) firebase.firestore = {};
  if (!firebase.firestore.FieldValue) firebase.firestore.FieldValue = { serverTimestamp: () => 'TS' };
  /* firebaseReady es const: no se puede reasignar, y tampoco hace falta.
     Lo que mira el boton de compartir es auth.currentUser, que si se
     puede poner. */
  (0, eval)("modoInvitado = false; usuario = 'jose';");
  window.hayCuenta = () => true;
  window.__compartidas = [];
  window.compartirEnlace = async (titulo, url) => { window.__compartidas.push(url); };
`;

(async () => {
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 915 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(2600);
  await p.evaluate(FALSO);

  /* ── 1. Los botones salen, y el replay sigue abierto ─────────────── */
  const abierto = await p.evaluate(`(async () => {
    iniciarReplayInbox(${MSG});
    await new Promise(r => setTimeout(r, 200));
    const ov = document.getElementById('replay-overlay');
    return {
      abierto: ov.classList.contains('activo'),
      botones: !document.getElementById('replay-botones').hidden,
      compartir: !document.getElementById('replay-compartir').hidden,
      pista: document.getElementById('replay-pista').textContent.trim(),
    };
  })()`);
  chk(abierto.abierto, 'el replay se abre', abierto);
  chk(abierto.botones && abierto.compartir, 'y ahora sí hay botones dentro', abierto);
  chk(abierto.pista.length > 0, 'con una pista de que tocar el dibujo responde', abierto);

  /* ── 2. R-a · tocar el botón NO cierra ni borra ──────────────────── */
  await p.click('#replay-compartir');
  await p.waitForTimeout(450);
  const trasCompartir = await p.evaluate(() => ({
    sigueAbierto: document.getElementById('replay-overlay').classList.contains('activo'),
    borrados: window.__borrados.slice(),
    documentos: window.__escritos.length,
    destino: (window.__escritos[0] || {}).to,
    nombre: (window.__escritos[0] || {}).fromName,
    autorReal: (window.__escritos[0] || {}).from,
    compartidas: window.__compartidas.slice(),
  }));
  chk(trasCompartir.sigueAbierto,
      'R-a · pulsar compartir NO cierra el replay', trasCompartir);
  chk(trasCompartir.borrados.length === 0,
      'R-a · y NO borra el dibujo (era lo que lo hacía imposible)', trasCompartir);
  chk(trasCompartir.documentos === 1 && trasCompartir.destino === 'publico',
      'se crea UNA copia pública, no se reparte el id de tu bandeja', trasCompartir);
  chk(trasCompartir.nombre === 'ana',
      'y el crédito es de quien dibujó, no tuyo', trasCompartir);
  chk(trasCompartir.autorReal === 'u-yo',
      'aunque quien la escribe seas tú, como exigen las reglas', trasCompartir);
  chk(trasCompartir.compartidas.length === 1 && /\?view=COPIA1$/.test(trasCompartir.compartidas[0]),
      'y lo que se comparte es el enlace de la copia', trasCompartir);

  /* ── 3. Pulsar otra vez no crea otra copia ───────────────────────── */
  await p.click('#replay-compartir');
  await p.waitForTimeout(400);
  const otraVez = await p.evaluate(() => ({
    documentos: window.__escritos.length,
    compartidas: window.__compartidas.slice(),
  }));
  chk(otraVez.documentos === 1, 'pulsar dos veces NO crea una segunda copia', otraVez);
  chk(otraVez.compartidas.length === 2 && otraVez.compartidas[1] === otraVez.compartidas[0],
      'se vuelve a compartir la misma', otraVez);

  /* ── 4. La ✕ cierra sin borrar y sin meterte a responder ─────────── */
  await p.click('#replay-cerrar');
  await p.waitForTimeout(300);
  const trasCerrar = await p.evaluate(() => ({
    cerrado: !document.getElementById('replay-overlay').classList.contains('activo'),
    borrados: window.__borrados.length,
    respondiendo: getComputedStyle(document.getElementById('strip-back')).display !== 'none',
    botonesOcultos: document.getElementById('replay-botones').hidden,
  }));
  chk(trasCerrar.cerrado, '✕ cierra el replay', trasCerrar);
  chk(trasCerrar.borrados === 0, 'y NO borra el dibujo', trasCerrar);
  chk(!trasCerrar.respondiendo, 'ni te mete en modo respuesta', trasCerrar);
  chk(trasCerrar.botonesOcultos, 'y los botones se recogen al cerrar', trasCerrar);

  /* ── 4b. El enlace de un dibujo PRIVADO: apagado, no ausente ──────
     Jose: «que el icono del link aparezca pero desactivado y con el
     candado encima, para que el usuario no se pregunte por qué no está». */
  const priv = await p.evaluate(`(async () => {
    iniciarReplayInbox(Object.assign(${MSG}, { id:'priv1', privado:true }));
    await new Promise(r => setTimeout(r, 200));
    const b = document.getElementById('replay-compartir');
    const antes = window.__escritos.length;
    b.click();
    await new Promise(r => setTimeout(r, 200));
    const r = { visible: !b.hidden, icono: b.textContent,
                apagado: b.classList.contains('bloqueado'),
                ayuda: b.title, creo: window.__escritos.length - antes,
                sigueAbierto: document.getElementById('replay-overlay').classList.contains('activo') };
    cerrarReplay();
    return r;
  })()`);
  chk(priv.visible, 'en un dibujo privado el botón del enlace SIGUE a la vista', priv);
  chk(priv.apagado && priv.icono === '🔒', 'pero apagado y con candado', priv);
  chk(priv.creo === 0, 'y pulsarlo NO crea ninguna copia', priv);
  chk(priv.sigueAbierto, 'ni cierra el replay: solo dice por qué no', priv);
  chk(priv.ayuda.length > 0, 'y lo explica al posar encima', priv);

  /* ── 5. Tocar el DIBUJO sigue siendo responder, y lo saca de la bandeja ──
     El borrado en Firestore no se puede comprobar aquí: va detrás de
     `firebaseReady`, que es const y sin Firebase de verdad vale false. Lo
     que sí se ve, y es lo mismo para quien usa la app, es que el dibujo
     desaparece de la bandeja. */
  const trasTocar = await p.evaluate(`(async () => {
    bandejaEntrada = [${MSG}];
    iniciarReplayInbox(bandejaEntrada[0]);
    await new Promise(r => setTimeout(r, 200));
    /* En el LIENZO, que es lo que responde desde el cambio de Jose. */
    document.getElementById('replay-canvas')
      .dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await new Promise(r => setTimeout(r, 300));
    return {
      cerrado: !document.getElementById('replay-overlay').classList.contains('activo'),
      quedanEnBandeja: bandejaEntrada.length,
      respondiendo: getComputedStyle(document.getElementById('strip-back')).display !== 'none',
    };
  })()`);
  chk(trasTocar.cerrado && trasTocar.respondiendo,
      'tocar EL DIBUJO cierra y te pone a responder', trasTocar);
  chk(trasTocar.quedanEnBandeja === 0,
      'y ESE sí sale de la bandeja: ya lo viste', trasTocar);

  /* ── 6. Nada de escuchadores colgados entre un replay y el siguiente ── */
  const sinFugas = await p.evaluate(`(async () => {
    bandejaEntrada = [${MSG}];
    iniciarReplayInbox(bandejaEntrada[0]);
    await new Promise(r => setTimeout(r, 150));
    /* Pulsar un botón no puede "gastar" el toque: después de pulsarlo,
       tocar el dibujo tiene que seguir respondiendo. Con el once de
       antes esto se rompía. */
    document.getElementById('replay-compartir').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await new Promise(r => setTimeout(r, 120));
    const trasBoton = document.getElementById('replay-overlay').classList.contains('activo');
    document.getElementById('replay-canvas')
      .dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await new Promise(r => setTimeout(r, 250));
    return {
      seguiaAbierto: trasBoton,
      cerradoDespues: !document.getElementById('replay-overlay').classList.contains('activo'),
      quedanEnBandeja: bandejaEntrada.length,
    };
  })()`);
  chk(sinFugas.seguiaAbierto,
      'un pointerdown en un botón no cierra el replay', sinFugas);
  chk(sinFugas.cerradoDespues && sinFugas.quedanEnBandeja === 0,
      'y el toque siguiente en el dibujo sí responde: el escuchador no se gastó', sinFugas);

  /* ── 6b. Tocar FUERA del dibujo lo repite, no responde ────────────
     Idea de Jose. Antes cualquier toque respondía Y borraba el dibujo: un
     roce al borde de la pantalla te lo tiraba. */
  const fuera = await p.evaluate(`(async () => {
    /* Se sale del modo respuesta que dejó la sección anterior: si no, se
       estaría midiendo lo de antes y no lo de ahora. */
    salirModoRespuesta();
    await new Promise(r => setTimeout(r, 60));
    bandejaEntrada = [${MSG}];
    iniciarReplayInbox(bandejaEntrada[0]);
    await new Promise(r => setTimeout(r, 200));
    /* Un toque en el overlay pero NO en el lienzo ni en los botones. */
    const ov = document.getElementById('replay-overlay');
    ov.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await new Promise(r => setTimeout(r, 250));
    const r = {
      sigueAbierto: ov.classList.contains('activo'),
      siguenEnBandeja: bandejaEntrada.length,
      respondiendo: getComputedStyle(document.getElementById('strip-back')).display !== 'none',
    };
    cerrarReplay();
    return r;
  })()`);
  chk(fuera.sigueAbierto, 'tocar FUERA del dibujo no cierra el replay', fuera);
  chk(fuera.siguenEnBandeja === 1, 'y sobre todo NO tira el dibujo por un roce', fuera);
  chk(!fuera.respondiendo, 'ni te mete a responder sin querer', fuera);
  chk(/function repetirReplay\(\)/.test(APP),
      'lo que hace es repetirlo desde el principio');
  chk(!/#replay-canvas \{[^}]*pointer-events:none/.test(APP),
      'y el lienzo vuelve a recibir toques, o no se podrían distinguir');

  /* ── 7. Un dibujo privado no se podrá compartir (entrega 3) ──────── */
  const privado = await p.evaluate(`(() => ({
    normal:  puedeCompartirse({ id:'a' }),
    privado: puedeCompartirse({ id:'b', privado: true }),
  }))()`);
  chk(privado.normal === true && privado.privado === false,
      'el interruptor de los privados ya existe, en un solo sitio', privado);

  const propios = erroresDeLaApp(errs);
  if (propios.length) chk(false, 'sin errores de la app', propios);
  else chk(true, 'sin errores de la app');

  await b.close();
  await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ los botones del replay: tocar uno no borra el dibujo');
  process.exit(f ? 1 : 0);
})();

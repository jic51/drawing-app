/* Entrega 3 — un dibujo que mandas a alguien es para esa persona.
 *
 * Hasta ahora `allow get: if true` sobre `sketches`: con el id bastaba.
 * El id lo tiene el destinatario, y un id se escapa —se pega en un chat,
 * se queda en el historial, se comparte sin pensar—. Así que «lo que
 * mandas es para esa persona» era una costumbre, no una regla.
 *
 * Lo que cambia, y lo que NO:
 *
 *   · Lo decide el candado que hay junto a Enviar. Cerrado, solo lo abren
 *     quien lo mandó y quien lo recibió, y a quien lo recibe no le sale el
 *     botón del enlace. Abierto, que es lo normal, puede compartirlo — y a
 *     quien lo dibujó le llega el aviso de que lo hizo.
 *   · Lo PÚBLICO sigue siendo público, y a propósito: los enlaces que
 *     creas tú —Guardar → Copiar enlace, y compartir dentro del replay—
 *     escriben una copia SIN la marca. Un mensaje es privado; publicar es
 *     algo que haces tú.
 *   · Los dibujos de ANTES no llevan el campo, así que se siguen abriendo:
 *     publicar la regla no rompe ningún enlace que ya ande por ahí.
 *
 * Ejecutar:  node test-privacidad-dibujos.js   (o NAVEGADOR=webkit node ...)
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

/* La regla, tal y como la evalúa Firestore, escrita aquí en JavaScript.
   No sustituye a publicarla, pero sí atrapa lo que de verdad se rompe:
   que alguien le dé la vuelta a la condición y deje pasar a cualquiera, o
   que cierre de más y deje fuera a los dibujos de antes. */
function puedeAbrir(doc, uid) {
  const privado = doc.privado === true;
  return !privado || (uid != null && (uid === doc.to || uid === doc.from));
}

(async () => {
  /* ── 1. La regla publicada dice lo que creemos ───────────────────── */
  chk(/allow get: if resource\.data\.get\('privado', false\) != true/.test(REGLAS),
      'la regla mira `privado`, con false por defecto');
  chk(/request\.auth\.uid == resource\.data\.to\s*\n\s*\|\| request\.auth\.uid == resource\.data\.from/.test(REGLAS),
      'y deja pasar a quien lo recibió y a quien lo mandó');
  chk(!/allow get: if true;/.test(REGLAS),
      'ya no hay ningún `allow get: if true` en las reglas');

  /* ── 2. Quién puede abrir qué ────────────────────────────────────── */
  const privado = { privado: true, from: 'u-ana', to: 'u-beto' };
  const publico = { from: 'u-ana', to: 'publico' };
  const viejo   = { from: 'u-ana', to: 'u-beto' };   /* de antes del cambio */

  chk(puedeAbrir(privado, 'u-beto'), 'quien lo recibió abre el suyo');
  chk(puedeAbrir(privado, 'u-ana'),  'y quien lo mandó también');
  chk(!puedeAbrir(privado, 'u-otro'), 'un tercero con el id NO lo abre');
  chk(!puedeAbrir(privado, null), 'y sin cuenta tampoco');
  chk(puedeAbrir(publico, null), 'la copia pública se abre sin cuenta, desde cualquier sitio');
  chk(puedeAbrir(viejo, 'u-otro'), 'un dibujo de ANTES se sigue abriendo: no se rompe ningún enlace');

  /* ── 3. El código escribe la marca donde toca ────────────────────── */
  chk(/privado: enviarPrivado,\s*\n\s*viewed: false,/.test(APP),
      'lo que envías lleva siempre el campo, con lo que diga el candado');
  chk(/privado: d\.privado === true,/.test(APP),
      'y la bandeja se lo lleva, o el botón de compartir no se apagaría');
  chk(/privado: true,\s*\n\s*createdAt: FieldValue\.serverTimestamp\(\)/.test(FUNCS),
      'el dibujo de bienvenida también: es un saludo, no algo publicado');

  /* Las dos copias públicas NO deben llevar la marca. */
  const crear = APP.slice(APP.indexOf('async function crearEnlacePublico'),
                          APP.indexOf('async function copiarEnlaceDelDibujo'));
  chk(/to: DESTINO_PUBLICO/.test(crear) && !/privado/.test(crear),
      'la copia que creas tú a propósito NO es privada: para eso existe');

  /* ── 4. El navegador: el botón y la pantalla ─────────────────────── */
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 915 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(2600);

  const boton = await p.evaluate(() => ({
    normal:  puedeCompartirse({ id: 'a' }),
    privado: puedeCompartirse({ id: 'b', privado: true }),
  }));
  chk(boton.normal === true, 'el botón de compartir sigue para lo que no es privado', boton);
  chk(boton.privado === false, 'y se apaga en un dibujo privado', boton);

  /* La pantalla del visor: privado y caducado no dicen lo mismo. */
  chk(/function showPrivado\(\)/.test(APP),
      'el visor tiene pantalla propia para lo privado');
  chk(/err\.code === 'permission-denied'/.test(APP),
      'y la enseña cuando Firestore deniega, no un «error» genérico');
  const textos = await p.evaluate(() => {
    const antes = window.lang;
    const r = {};
    (0, eval)("lang = 'es'"); r.es = t('visor_privado');
    (0, eval)("lang = 'en'"); r.en = t('visor_privado');
    (0, eval)("lang = '" + (antes || 'en') + "'");
    return r;
  });
  chk(textos.es && textos.en && textos.es !== textos.en,
      'con su texto en los dos idiomas', textos);

  /* ── 5. El candado al enviar, y los tres estados de Enviados ────── */
  const candado = await p.evaluate(() => {
    const b = document.getElementById('privado-btn');
    const antes = { texto: b.textContent, pulsado: b.getAttribute('aria-pressed'), valor: enviarPrivado };
    b.click();
    const despues = { texto: b.textContent, pulsado: b.getAttribute('aria-pressed'), valor: enviarPrivado };
    b.click();   /* y lo dejamos como estaba */
    return { antes, despues, recordado: localStorage.getItem('ss_enviar_privado_v1') };
  });
  chk(candado.antes.valor === false && candado.antes.texto === '🔓',
      'por defecto el dibujo se puede compartir, como pidió Jose', candado);
  chk(candado.despues.valor === true && candado.despues.texto === '🔒',
      'y el candado lo cierra', candado);
  chk(candado.despues.pulsado === 'true',
      'con su estado para quien no ve el emoji', candado);
  chk(candado.recordado !== null,
      'y tu elección se recuerda: no se pregunta en cada dibujo', candado);

  chk(/privado: enviarPrivado,/.test(APP),
      'lo que se envía usa el candado, no un valor fijo');
  chk(/copiaDe: copiaDe \|\| null,/.test(APP),
      'la copia pública dice de qué dibujo salió');
  chk(/m\.compartido \? '🔗 ' \+ t\('outbox_compartido'\)/.test(APP),
      'y Enviados tiene tres estados: sin ver, visto, lo compartió');

  chk(/exports\.avisarCompartido = onDocumentCreated/.test(FUNCS),
      'el servidor marca y avisa cuando alguien comparte tu dibujo');
  const avisar = FUNCS.slice(FUNCS.indexOf('exports.avisarCompartido'),
                             FUNCS.indexOf('exports.notifySketchViewed'));
  chk(/if \(!autor \|\| autor === d\.from\) return;/.test(avisar),
      'compartir lo tuyo no se avisa a ti mismo');
  chk(/priv\.avisoCompartido === false/.test(avisar),
      'y respeta el interruptor de Ajustes');
  chk(avisar.indexOf("collection('enviados')") < avisar.indexOf('avisoCompartido === false'),
      'el icono se marca ANTES de mirar el interruptor: apagar el aviso no te deja sin saberlo');
  chk(!/descarg/i.test(avisar),
      'y no se inventa un «lo descargó», que no se puede saber');

  const propios = erroresDeLaApp(errs);
  if (propios.length) chk(false, 'sin errores de la app', propios);
  else chk(true, 'sin errores de la app');

  await b.close();
  await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ lo que mandas a alguien es para esa persona');
  process.exit(f ? 1 : 0);
})();

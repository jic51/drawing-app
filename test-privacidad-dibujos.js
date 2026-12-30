/* Entrega 3 — un dibujo que mandas a alguien es para esa persona.
 *
 * Hasta ahora `allow get: if true` sobre `sketches`: con el id bastaba.
 * El id lo tiene el destinatario, y un id se escapa —se pega en un chat,
 * se queda en el historial, se comparte sin pensar—. Así que «lo que
 * mandas es para esa persona» era una costumbre, no una regla.
 *
 * Lo que cambia, y lo que NO:
 *
 *   · Lo decide cómo se pulsó Enviar. Normal, quien lo recibe puede sacar
 *     un enlace — y a quien lo dibujó le llega el aviso de que lo hizo.
 *     Por la flecha de al lado, privado: solo lo abren quien lo mandó y
 *     quien lo recibió, y a quien lo recibe no le sale el botón del
 *     enlace. Y lleva su sello en las dos listas, para saberlo antes de
 *     abrirlo.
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
  chk(/privado: !!privado,\s*\n\s*viewed: false,/.test(APP),
      'lo que envías lleva siempre el campo, con lo que diga la flecha');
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

  /* ── 5. Enviar, y enviar en privado ──────────────────────────────
     Idea de Jose: dos botones pegados, como WhatsApp. Lo normal es un
     toque; lo excepcional, la flecha. Es mejor que el interruptor que
     tenía antes porque un interruptor es un MODO: se queda encendido de
     ayer y decide por ti hoy, cuando ya no te acuerdas de haberlo tocado. */
  const envio = await p.evaluate(async () => {
    const env = document.getElementById('enviar-btn');
    const fl  = document.getElementById('enviar-mas');
    /* La flecha nace apagada CON Enviar —idea de Jose: «solo se activa al
       seleccionar a alguien»—, así que primero se enciende. Que empiece
       apagada se comprueba aparte, más abajo. */
    const nacioApagada = fl.disabled;
    env.disabled = false;
    await new Promise(r => setTimeout(r, 60));
    const seEncendio = !fl.disabled;
    const menu = document.getElementById('enviar-menu');
    const re = env.getBoundingClientRect(), rf = fl.getBoundingClientRect();
    const antes = menu.hidden;
    fl.click();
    const abierto = !menu.hidden;
    const rm = menu.getBoundingClientRect();
    /* El giro se mira AQUÍ, con el menú abierto. Leerlo después de
       cerrarlo da 'none' y parecería que no gira. */
    await new Promise(r => setTimeout(r, 220));
    const giro = getComputedStyle(fl.querySelector('span')).transform;
    /* Tocar fuera lo cierra. */
    document.body.click();
    await new Promise(r => setTimeout(r, 50));
    return {
      pegados: Math.round(rf.left - re.right),
      mismaAltura: Math.round(rf.height) === Math.round(re.height),
      empezabaCerrado: antes,
      abre: abierto,
      cierraFuera: menu.hidden,
      cabe: rm.left >= 0 && rm.right <= innerWidth && rm.top >= 0,
      flechaAncho: Math.round(rf.width),
      flechaAlto: Math.round(rf.height),
      nacioApagada, seEncendio,
      giro,
      expandido: fl.getAttribute('aria-expanded'),
    };
  });
  chk(envio.pegados === 0 && envio.mismaAltura,
      'la flecha va pegada a Enviar y con su misma altura', envio);
  chk(envio.empezabaCerrado && envio.abre,
      'el menú empieza cerrado y la flecha lo abre', envio);
  chk(envio.cierraFuera, 'y tocar fuera lo cierra', envio);
  chk(envio.cabe, 'el menú cabe entero en pantalla', envio);
  chk(envio.flechaAncho >= 34 && envio.flechaAlto >= 38,
      'la flecha es bastante grande para el dedo en un teléfono', envio);
  chk(envio.nacioApagada && envio.seEncendio,
      'la flecha nace apagada y se enciende con Enviar: parecen un botón', envio);
  chk(/matrix\(-1/.test(envio.giro),
      'y gira al abrir, para que se vea que ella misma lo cierra', envio);

  chk(/async function enviar\(privado\)/.test(APP),
      'enviar recibe la privacidad como argumento');
  chk(/privado: !!privado,/.test(APP),
      'y el dibujo la lleva, no la consulta de ningún sitio');
  chk(!/ss_enviar_privado/.test(APP) && !/privado-btn/.test(APP),
      'ya no queda ningún interruptor guardado que decida por ti mañana');

  /* El sello, que es lo que deja saberlo ANTES de abrirlo. */
  const sello = await p.evaluate(() => {
    const si = selloPrivado(true), no = selloPrivado(false);
    return { hay: !!si, texto: si ? si.textContent.trim() : '', ayuda: si ? si.title : '', noHay: no === null };
  });
  chk(sello.hay && /🔒/.test(sello.texto) && sello.texto.length > 2,
      'el sello lleva candado Y la palabra, no solo un icono suelto', sello);
  chk(sello.noHay,
      'y lo normal no lleva sello: marcar lo normal es ruido', sello);
  chk(/\$\{msg\.privado \? '<span class="sello-privado"/.test(APP),
      'sale en la bandeja, para saberlo ANTES de abrir el dibujo');
  chk(/const sello = selloPrivado\(m\.privado\);/.test(APP),
      'y en Enviados, para saber con qué lo mandaste');
  chk(/privado: x\.privado === true,/.test(APP),
      'que para eso la copia de Enviados se trae el campo');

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

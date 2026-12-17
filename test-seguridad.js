/* Lo que entra de fuera, y lo que no puede costar dinero.
 *
 * Tres cosas que salieron de la revisión del 2026-12-15 y que, si se
 * deshacen, se deshacen en silencio: ninguna da error, simplemente vuelve a
 * estar el agujero.
 *
 *   S2  El nombre que se enseña en el aviso del teléfono sale de `users`,
 *       nunca del documento del dibujo. Si sale del dibujo, cualquiera
 *       puede mandar un aviso que diga lo que quiera con la marca de la app.
 *
 *   S5  Los errores que se guardan en Firestore tienen tope. Sin tope, un
 *       error dentro de un bucle de dibujo escribe miles de documentos en un
 *       minuto, y escribir se paga.
 *
 *   F1  Las tarjetas de la bandeja NO enseñan el enlace público del dibujo
 *       que te mandaron. Ese enlace lo abre cualquiera.
 *
 *   F2  Un dibujo con datos raros no deja la app muda.
 *
 * Ejecutar:  node test-seguridad.js      (o NAVEGADOR=webkit node ...)
 */
const fs = require('fs');
const path = require('path');
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

const APP = fs.readFileSync(path.join(__dirname, 'app/sketchsendv14.html'), 'utf8');
const FUNCS = fs.readFileSync(path.join(__dirname, 'functions/index.js'), 'utf8');

(async () => {
  /* ── S2 · el aviso no se fía del dibujo ──────────────────────────── */
  chk(/function nombreDeVerdad\(/.test(FUNCS),
      'S2 · existe un solo sitio donde se decide el nombre que se enseña');

  /* El aviso de «te envió un dibujo» tiene que sacar `fromName` de `users`,
     no de `sketch`. La señal de que lo hace: el destructuring del documento
     ya no incluye fromName, y hay una lectura de users/{from}. */
  const envio = FUNCS.slice(FUNCS.indexOf('exports.sendSketchNotification'),
                            FUNCS.indexOf('exports.notifySketchViewed'));
  chk(!/const \{ to, fromName \} = sketch/.test(envio),
      'S2 · el aviso ya NO saca el nombre del documento del dibujo');
  chk(/nombreDeVerdad\(autorDoc\)/.test(envio),
      'S2 · lo saca del documento de usuario del remitente');
  chk(/collection\('users'\)\.doc\(from\)/.test(envio),
      'S2 · y ese documento se lee de verdad');

  /* Y el otro aviso usa la MISMA función, no una copia. */
  const visto = FUNCS.slice(FUNCS.indexOf('exports.notifySketchViewed'),
                            FUNCS.indexOf('exports.emparejarConCreador'));
  chk(/nombreDeVerdad\(quienDoc\)/.test(visto),
      'S2 · el aviso de «vieron tu dibujo» usa la misma función, no una copia');

  /* ── La bienvenida se puede seguir ───────────────────────────────── */
  const bienv = FUNCS.slice(FUNCS.indexOf('async function mandarBienvenida'));
  chk(/collection\('enviados'\)\.doc\(ref\.id\)/.test(bienv),
      'el dibujo de bienvenida deja copia en tu bandeja de salida');
  chk(/miniatura: d\.miniatura/.test(bienv),
      'y con su miniatura, que se graba al guardar la bienvenida');
  chk(/miniatura: miniaturaDeTrazos\(trazos\)/.test(APP),
      'la app guarda esa miniatura en config/bienvenida');

  /* ── S5 · el log de errores tiene tope ───────────────────────────── */
  chk(/ERRORES_TOPE/.test(APP) && /_erroresVistos/.test(APP),
      'S5 · el guardado de errores lleva tope y antirrepetición');

  /* ── F1 · fuera el enlace de las tarjetas ────────────────────────── */
  chk(!/inbox-enlace/.test(APP),
      'F1 · las tarjetas de la bandeja ya no enseñan el enlace público');

  /* ── Lo que hace falta un navegador para comprobar ───────────────── */
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const p = await b.newPage({ viewport: { width: 420, height: 880 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(2500);

  /* F2 · basura entra, lista vacía sale. Nada revienta. */
  const sane = await p.evaluate(() => {
    const casos = {
      nulo:        saneaTrazos(null),
      texto:       saneaTrazos('hola'),
      numero:      saneaTrazos(42),
      conHuecos:   saneaTrazos([null, 0, 'x', { tipo: 'seg' }, {}]),
      bueno:       saneaTrazos([{ tipo: 'inicio' }, { tipo: 'seg' }]),
    };
    return {
      nulo: casos.nulo.length, texto: casos.texto.length, numero: casos.numero.length,
      conHuecos: casos.conHuecos.length, bueno: casos.bueno.length,
      esLista: Object.values(casos).every(Array.isArray),
    };
  });
  chk(sane.esLista, 'F2 · sanear trazos devuelve SIEMPRE una lista', sane);
  chk(sane.nulo === 0 && sane.texto === 0 && sane.numero === 0,
      'F2 · lo que no es una lista se queda en vacío, sin reventar', sane);
  chk(sane.conHuecos === 1, 'F2 · se tiran los huecos y lo que no tiene tipo', sane);
  chk(sane.bueno === 2, 'F2 · y lo bueno pasa entero', sane);

  /* Y la proporción nunca sale Infinito ni NaN, pase lo que pase. */
  const asp = await p.evaluate(() => ({
    sinNada:  aspectoDe([]),
    altoCero: aspectoDe([{ tipo: 'inicio', origW: 100, origH: 0 }]),
    texto:    aspectoDe([{ tipo: 'inicio', origW: 'x', origH: 'y' }]),
    negativo: aspectoDe([{ tipo: 'inicio', origW: -5, origH: 10 }]),
    bueno:    aspectoDe([{ tipo: 'inicio', origW: 200, origH: 100 }]),
  }));
  chk(Object.values(asp).every(v => Number.isFinite(v) && v > 0),
      'F2 · la proporción del lienzo nunca es Infinito, NaN ni cero', asp);
  chk(asp.bueno === 2, 'F2 · y con datos buenos da la proporción de verdad', asp);

  /* S7 · la caducidad se calcula con la hora del SERVIDOR cuando se puede. */
  const cad = await p.evaluate(() => {
    const t0 = 1700000000000;
    const servidor = { toMillis: () => t0 };
    return {
      conDura:  caducaDe({ createdAt: servidor, duraMs: 3600000, expiresAt: 1 }, 0),
      esperado: t0 + 3600000,
      /* Un dibujo viejo no lleva duraMs: se usa su expiresAt, como antes. */
      viejo:    caducaDe({ expiresAt: { toMillis: () => 999 } }, 0),
      vacio:    caducaDe({}, 12345),
    };
  });
  chk(cad.conDura === cad.esperado,
      'S7 · con duraMs la caducidad sale de la hora del servidor', cad);
  chk(cad.viejo === 999, 'S7 · un dibujo de antes sigue usando su expiresAt', cad);
  chk(cad.vacio === 12345, 'S7 · y sin ningún dato se usa el valor por defecto', cad);

  const propios = erroresDeLaApp(errs);
  if (propios.length) chk(false, 'sin errores de la app', propios);
  else chk(true, 'sin errores de la app');

  await b.close();
  await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ lo que entra de fuera se mira, y nada se puede disparar sin tope');
  process.exit(f ? 1 : 0);
})();

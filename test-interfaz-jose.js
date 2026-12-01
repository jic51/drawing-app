/* Tres cosas que Jose encontró usando la app en su Samsung, el 2026-12-01.
 *
 *  1. «El toast del downloading no es fijo, se agranda y encoge según
 *     avanzan los números del porcentaje.» La caja se ajustaba al
 *     contenido entre un min-width y un max-width, así que pasar de «9%» a
 *     «100%» la hacía crecer. Tiene que ser fija, pero del tamaño de la
 *     pantalla.
 *
 *  2. «¿Por qué la app es morada en los extremos de arriba y abajo?»
 *     `<meta name="theme-color">` estaba fijo en el morado del acento y
 *     Android pinta con él la barra de estado y la de navegación.
 *
 *  3. Dos capturas: en Ajustes salían sus 16 amigos y debajo del lienzo no
 *     salía ninguno. «Es como que la app carga de nuevo todo pero no todo
 *     se recarga.» El carrusel dependía solo del onSnapshot y su manejador
 *     de error no repintaba ni reintentaba nada, así que se quedaba clavado
 *     en el «no tienes amigos» que se pinta al arrancar.
 *
 * Ejecutar:  node test-interfaz-jose.js     (o NAVEGADOR=webkit node ...)
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c ? '✅' : '❌') + ' ' + m + (d !== undefined ? '   ' + JSON.stringify(d) : '')); };

(async () => {
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();

  /* ── 1. La barra de descarga no se mueve ───────────────────────────
     En el móvil de Jose y en un escritorio, que el ancho sale de la
     pantalla y tiene que seguir siendo fijo en las dos. */
  for (const pantalla of [
    { nombre: 'móvil  412x915', viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true },
    { nombre: 'escritorio 1280', viewport: { width: 1280, height: 900 } },
  ]) {
    const ctxb = await b.newContext(pantalla);
    const p = await ctxb.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    const anchos = await p.evaluate(async () => {
      descarga.abrir('Grabando el video… (12s)');
      const medir = () => Math.round(document.getElementById('descarga').getBoundingClientRect().width);
      const out = [];
      for (const pct of [0, 0.09, 0.5, 0.99, 1]) {
        descarga.poner(pct);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        out.push({ pct, ancho: medir() });
      }
      /* Y con el texto final, que es el más largo de todos. */
      descarga.poner(1, 'Guardando el archivo…');
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      out.push({ pct: 'guardando', ancho: medir() });
      descarga.cerrar();
      return out;
    });

    const distintos = new Set(anchos.map(a => a.ancho));
    chk(distintos.size === 1,
        `[${pantalla.nombre}] la barra de descarga NO cambia de ancho con el porcentaje`,
        anchos);
    chk(anchos[0].ancho <= pantalla.viewport.width * 0.92,
        `[${pantalla.nombre}] y cabe en la pantalla`,
        { ancho: anchos[0].ancho, pantalla: pantalla.viewport.width });

    /* ── 2. El color de las barras del sistema sigue al tema ────────── */
    const colores = await p.evaluate(() => {
      const leer = () => document.querySelector('meta[name="theme-color"]').getAttribute('content');
      applyTheme('dark');  const oscuro = leer();
      applyTheme('light'); const claro  = leer();
      return { oscuro, claro, fondoOscuro: '#0f0f13', fondoClaro: '#f0f0f7' };
    });
    chk(colores.oscuro.toLowerCase() === colores.fondoOscuro &&
        colores.claro.toLowerCase() === colores.fondoClaro,
        `[${pantalla.nombre}] las barras de Android siguen al tema, no se quedan moradas`, colores);

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, `[${pantalla.nombre}] errores de la app`, propios.slice(0, 2));
    await p.close(); await ctxb.close();
  }

  /* ── 3. El carrusel no miente ni se queda clavado ──────────────────── */
  {
    const p = await b.newPage({ viewport: { width: 412, height: 915 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    const r = await p.evaluate(async () => {
      const texto = () => (carouselEl.textContent || '').trim();

      /* (a) Nada más arrancar no se sabe todavía si hay amigos.
         `firebaseReady` es constante, así que si en esta caja no hay
         Firebase el mensaje de vacío no se pinta nunca y la comprobación
         (b) no diría nada. Se avisa y se salta, en vez de dar por buena una
         prueba que no probó. */
      if (!firebaseReady) return { sinFirebase: true };
      _amistadesSabidas = false;
      amigosCache = []; solicitudesCache = []; enviadasCache = [];
      pintarCarrusel();
      const antesDeSaber = texto();

      /* (b) Llega la respuesta y de verdad no hay ninguno: ahí sí se dice. */
      _amistadesSabidas = true;
      pintarCarrusel();
      const sabiendoQueNoHay = texto();

      /* (c) Y con amigos, salen. */
      amigosCache = [
        { id: 'u1', nombre: 'ana',  username: 'ana',  photoURL: null, lastSeen: Date.now() },
        { id: 'u2', nombre: 'luis', username: 'luis', photoURL: null, lastSeen: Date.now() },
      ];
      pintarCarrusel();
      const conAmigos = carouselEl.querySelectorAll('.citem').length;

      return {
        antesDeSaber, sabiendoQueNoHay, conAmigos,
        /* (d) Y existe la recuperación: la escucha se puede levantar. */
        hayRecuperacion: typeof rehacerEscuchaAmistades === 'function',
      };
    });

    if (r.sinFirebase) {
      console.log('⏭️  sin Firebase en esta caja: el carrusel no se puede comprobar aquí');
    } else {
    chk(r.antesDeSaber === '',
        'antes de la primera respuesta el carrusel NO dice «no tienes amigos»',
        { decia: r.antesDeSaber });
    chk(r.sabiendoQueNoHay.length > 0,
        'cuando ya se sabe que no hay ninguno, sí lo dice', { dice: r.sabiendoQueNoHay });
    chk(r.conAmigos === 2, 'con amigos en la caché, los pinta', { circulos: r.conAmigos });
    chk(r.hayRecuperacion, 'existe la recuperación de la escucha de amistades');
    }

    /* (e) Y que al caerse la escucha se suelte y se vuelva a intentar, en
           vez de quedarse muda para siempre. */
    const tras = await p.evaluate(async () => {
      let resuscrito = false;
      _amistadesSuelta = () => { /* soltar */ };
      _amistadesFallos = 0;
      const orig = window.vigilarAmistades;
      window.vigilarAmistades = () => { resuscrito = true; };
      rehacerEscuchaAmistades(new Error('permission-denied de mentira'));
      const sueltaLimpiada = _amistadesSuelta === null;
      await new Promise(r => setTimeout(r, 2600));
      window.vigilarAmistades = orig;
      return { sueltaLimpiada, resuscrito };
    });
    chk(tras.sueltaLimpiada, 'al fallar, la escucha vieja se suelta');
    chk(tras.resuscrito, 'y se vuelve a suscribir sola', tras);

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores de la app en el carrusel', propios.slice(0, 2));
    await p.close();
  }

  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ los tres de Jose, arreglados');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

/* El enlace `?view=` — lo que Jose vio al abrir uno de verdad, el 2026-12-01.
 *
 *  1. DOS LOGOS. La ventana ya lleva el logo animado arriba, y dentro del
 *     dibujo salía otro con el @usuario. «La regla es solo un logo: si ya
 *     está arriba el principal, el de dentro del dibujo no va.»
 *
 *  2. TEXTO DE MÁS. «Drawing by @x» → el «Drawing» es implícito. Y el
 *     «It's quick!» sobra.
 *
 *  3. EL IDIOMA. «¿Va según quien lo hizo, quien lo recibió, o el aparato
 *     de quien lo abre? Debería por la última.» No era ninguna: era inglés
 *     para todo el que no hubiera elegido idioma antes.
 *
 *  4. EL DIBUJO DIMINUTO EN EL ORDENADOR. Cabecera arriba y botón abajo
 *     dejaban al dibujo —que es vertical— un tercio de una pantalla
 *     apaisada. «Movamos los botones y textos a un lado para que el canvas
 *     ocupe todo el alto.»
 *
 *  5. DOS PESTAÑAS Y SIN VUELTA ATRÁS. El botón hacía una navegación de
 *     verdad; con la app instalada, Android la capturaba y la abría en su
 *     propia ventana, que al ser `standalone` no tiene botón de atrás.
 *
 * Ejecutar:  node test-visor-enlace.js     (o NAVEGADOR=webkit node ...)
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c ? '✅' : '❌') + ' ' + m + (d !== undefined ? '   ' + JSON.stringify(d) : '')); };

(async () => {
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();

  /* ── 1. Un solo logo dentro del enlace ───────────────────────────── */
  {
    const p = await b.newPage({ viewport: { width: 412, height: 915 } });
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2400);
    const r = await p.evaluate(() => {
      const fuente = document.documentElement.innerHTML;
      /* El bucle del visor no debe pegar ninguna firma en el lienzo. */
      const i = fuente.indexOf('function loop(strokes)');
      const j = fuente.indexOf('function cerrarVisor');
      const bloque = i >= 0 && j > i ? fuente.slice(i, j) : '';
      return {
        encontrado: i >= 0,
        pintaFirma: /pintarFirmaVideo\s*\(\s*ctx/.test(bloque),
        preparaFirma: /prepararFirmaVideo/.test(bloque),
        /* Y la firma sigue existiendo para el vídeo, que ahí SÍ hace falta. */
        siguePara: typeof prepararFirmaVideo === 'function' && typeof dibujarFirma === 'function',
      };
    });
    chk(r.encontrado, 'se encontró el bucle del visor para comprobarlo');
    chk(!r.pintaFirma && !r.preparaFirma,
        'el enlace NO pinta una segunda firma encima del dibujo', r);
    chk(r.siguePara, 'y la firma sigue existiendo para el vídeo, que viaja solo');
    await p.close();
  }

  /* ── 2 y 3. Los textos, y el idioma del APARATO ──────────────────── */
  for (const caso of [
    { nombre: 'aparato en español', locale: 'es-DO', espera: 'es' },
    { nombre: 'aparato en inglés',  locale: 'en-US', espera: 'en' },
    { nombre: 'aparato en francés', locale: 'fr-FR', espera: 'en' },
  ]) {
    const c = await b.newContext({ locale: caso.locale, viewport: { width: 412, height: 915 } });
    const p = await c.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2400);
    const r = await p.evaluate(() => ({
      lang,
      porDefecto: typeof idiomaDelAparato === 'function' ? idiomaDelAparato() : null,
      by: t('viewer_drawing_by'),
      hint: t('viewer_hint'),
    }));
    chk(r.lang === caso.espera,
        `[${caso.nombre}] el enlace sale en el idioma del aparato de quien lo abre`,
        { lang: r.lang, esperado: caso.espera });
    chk(!/drawing|dibujo/i.test(r.by),
        `[${caso.nombre}] «${r.by}» ya no repite la palabra dibujo`, { by: r.by });
    chk(!/quick|rápido|rapido/i.test(r.hint),
        `[${caso.nombre}] el «es rápido» ya no está`, { hint: r.hint });
    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, `[${caso.nombre}] errores de la app`, propios.slice(0, 2));
    await c.close();
  }

  /* ── 4. En pantalla ancha, el dibujo se queda con el alto ─────────── */
  for (const v of [
    { nombre: 'escritorio 1440x820', viewport: { width: 1440, height: 820 }, minPct: 80, fila: true },
    { nombre: 'móvil 412x915',       viewport: { width: 412, height: 915 },  minPct: 55, fila: false },
  ]) {
    const c = await b.newContext({ ...v, colorScheme: 'dark' });
    const p = await c.newPage();
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2400);

    const r = await p.evaluate(() => {
      const screen = document.getElementById('viewer-screen');
      screen.classList.add('activo');
      document.getElementById('viewer-loading').style.display = 'none';
      document.getElementById('viewer-sender').style.display = 'flex';
      document.getElementById('viewer-expira').style.display = 'flex';
      document.getElementById('viewer-cta').style.display = 'flex';
      const el = document.getElementById('viewer-canvas');
      el.style.display = 'block';
      const main = document.getElementById('viewer-main').getBoundingClientRect();
      const RATIO = 9 / 16;
      let h = main.height, w = h * RATIO;
      if (w > main.width) { w = main.width; h = w / RATIO; }
      el.style.width = Math.floor(w) + 'px'; el.style.height = Math.floor(h) + 'px';

      const cj = el.getBoundingClientRect();
      const cab = document.getElementById('viewer-header').getBoundingClientRect();
      const cta = document.getElementById('viewer-cta').getBoundingClientRect();
      return {
        pct: Math.round(cj.height / innerHeight * 100),
        /* Cuánto hay entre donde acaba el texto y donde empieza el dibujo. */
        hueco: Math.round(cj.left - Math.max(cab.right, cta.right)),
        mismoAncho: Math.abs(cab.width - cta.width) < 2,
        /* En fila, el texto está AL LADO: el dibujo empieza a su derecha. */
        textoAlLado: cab.right <= cj.left + 1 && cta.right <= cj.left + 1,
        /* En columna, el botón va DEBAJO del dibujo, no encima. */
        botonDebajo: cta.top >= cj.bottom - 1,
        /* Y la línea del tiempo alineada con el resto de la cabecera. */
        tiempoAlineado: Math.abs(
          document.getElementById('viewer-expira').getBoundingClientRect().left - cab.left) < 2,
      };
    });

    chk(r.pct >= v.minPct,
        `[${v.nombre}] el dibujo ocupa el alto de la pantalla`,
        { porcentaje: r.pct, minimo: v.minPct });
    if (v.fila) {
      chk(r.textoAlLado, `[${v.nombre}] el texto y el botón están AL LADO del dibujo`, r);
      /* Jose: «mueve los datos del link más cerca del dibujo, parecen
         peleados». Las dos mitades centraban su contenido, así que entre
         ellos quedaba medio ancho de pantalla vacío. */
      chk(r.hueco <= 80,
          `[${v.nombre}] el texto está PEGADO al dibujo, no al otro extremo`,
          { huecoPx: r.hueco });
      chk(r.mismoAncho,
          `[${v.nombre}] el botón mide lo mismo que el bloque de texto`, r);
    } else {
      chk(r.botonDebajo, `[${v.nombre}] el botón sigue DEBAJO del dibujo, no encima`, r);
    }
    chk(r.tiempoAlineado,
        `[${v.nombre}] la línea del tiempo va alineada con la cabecera, no centrada`, r);
    await c.close();
  }

  /* ── 5. El botón no navega: ni pestaña nueva, ni enlace perdido ──── */
  {
    const c = await b.newContext({ viewport: { width: 412, height: 915 } });
    const p = await c.newPage();
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2400);
    const r = await p.evaluate(() => {
      const fuente = document.documentElement.innerHTML;
      const i = fuente.indexOf("viewer-reply-btn').addEventListener");
      const bloque = i >= 0 ? fuente.slice(i, i + 400) : '';
      return {
        encontrado: i >= 0,
        navega: /location\.href\s*=/.test(bloque),
        /* Con pushState la dirección cambia sin navegar, así que atrás
           devuelve el dibujo. */
        hayCerrar: /cerrarVisor/.test(bloque),
        usaPushState: /history\.pushState/.test(fuente),
        escuchaAtras: /addEventListener\('popstate'/.test(fuente),
      };
    });
    chk(r.encontrado, 'se encontró el botón del visor para comprobarlo');
    chk(!r.navega, 'el botón NO hace una navegación (ni pestaña nueva ni ventana de Android)', r);
    chk(r.hayCerrar && r.usaPushState, 'cambia la dirección con pushState, sin navegar', r);
    chk(r.escuchaAtras, 'y escucha el botón de atrás para devolver el dibujo', r);
    await c.close();
  }

  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ el enlace: un logo, el idioma de quien lo abre, y el dibujo entero');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

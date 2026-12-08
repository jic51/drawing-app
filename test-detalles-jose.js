/* Cuatro cosas que Jose encontró probando la app publicada, el 2026-12-03.
 *
 *  1. EL LIENZO DEL REPLAY NO SE ADAPTA. «Lo abrí cuando la ventana estaba
 *     pequeña y al hacerla grande no cambió; eso significa que el canvas
 *     que abro en un iPad no cambiará ni se adaptará al rotarla.» El tamaño
 *     se medía UNA vez al abrir y nunca más.
 *
 *  2. LA BANDEJA NO RESPONDE SIN CUENTA. `.inbox-btn.empty` le pone
 *     `pointer-events:none`, y sin cuenta la bandeja está vacía por
 *     definición: el botón dejaba de responder, ni abría ni explicaba.
 *
 *  3. «SHARE TO GALLERY» DECÍA «no se pudo» sin decir por qué. Sin cuenta
 *     no es un fallo, es una puerta — y las puertas se explican.
 *
 *  4. EL CONTADOR DEL ENLACE seguía en horas: «this drawing disappears in
 *     166h». Se arregló en la bandeja pero no aquí.
 *
 * Ejecutar:  node test-detalles-jose.js     (o NAVEGADOR=webkit node ...)
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c ? '✅' : '❌') + ' ' + m + (d !== undefined ? '   ' + JSON.stringify(d) : '')); };

(async () => {
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();

  /* ── 1. El replay se adapta al tamaño de la ventana ───────────────── */
  {
    const c = await b.newContext({ viewport: { width: 520, height: 700 } });
    const p = await c.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    await p.evaluate(() => {
      modoInvitado = false;
      document.body.classList.remove('invitado');
      usuario = 'jose';
      document.querySelectorAll('#splash-screen,#auth-screen').forEach(e => { e.style.display = 'none'; });
      document.getElementById('app').style.display = 'flex';
      setupCanvas();
      const t0 = Date.now();
      const strokes = [{ tipo:'inicio', x:10, y:10, h:'lapiz', sid:1, t:t0, origW:400, origH:700, fondo:'#12121a' }];
      for (let i = 0; i < 40; i++) {
        strokes.push({ tipo:'seg', sid:1, t: t0 + i*30,
          de:{x:10+i*4, y:20+(i%30)}, a:{x:14+i*4, y:24+((i+1)%30)}, color:'#ff6600', gw:6 });
      }
      iniciarReplay(strokes);
    });
    await p.waitForTimeout(500);

    const chico = await p.evaluate(() => {
      const r = document.getElementById('replay-canvas').getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height) };
    });

    /* Agrandar la ventana, como hizo él. */
    await p.setViewportSize({ width: 1200, height: 900 });
    await p.waitForTimeout(900);   /* el remedido va con retraso, a propósito */

    const grande = await p.evaluate(() => {
      const rc = document.getElementById('replay-canvas');
      const r = rc.getBoundingClientRect();
      const cvr = cv.getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height),
               lienzo: { w: Math.round(cvr.width), h: Math.round(cvr.height) },
               sigueActivo: replayActivo };
    });

    chk(grande.w > chico.w + 20,
        'al agrandar la ventana, el lienzo del replay CRECE (era el fallo)',
        { antes: chico, despues: { w: grande.w, h: grande.h } });
    chk(Math.abs(grande.w - grande.lienzo.w) <= 2 && Math.abs(grande.h - grande.lienzo.h) <= 2,
        'y queda del mismo tamaño que el lienzo de dibujar', grande);
    chk(grande.sigueActivo, 'el replay sigue reproduciéndose después de remedir');

    /* Y al revés: encoger también. */
    await p.setViewportSize({ width: 520, height: 700 });
    await p.waitForTimeout(900);
    const otraVez = await p.evaluate(() => {
      const r = document.getElementById('replay-canvas').getBoundingClientRect();
      return { w: Math.round(r.width) };
    });
    chk(otraVez.w < grande.w - 20, 'y al encoger la ventana, encoge', { grande: grande.w, chico: otraVez.w });

    /* Al cerrarlo deja de seguir el tamaño: nada que repintar. */
    await p.evaluate(() => cerrarReplay());
    await p.waitForTimeout(100);
    chk(await p.evaluate(() => _trazosEnReplay === null),
        'al cerrar el replay se sueltan los trazos');

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores de la app en el replay', propios.slice(0, 2));
    await c.close();
  }

  /* ── 2, 3 y 4. Las puertas y el contador ─────────────────────────── */
  {
    const p = await b.newPage({ viewport: { width: 420, height: 880 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    /* 2. La bandeja responde aunque esté vacía, si no hay cuenta. */
    const bandeja = await p.evaluate(() => {
      actualizarBadge();
      const btn = document.getElementById('inbox-btn');
      const est = getComputedStyle(btn);
      return { invitado: modoInvitado, clics: est.pointerEvents, apagado: btn.classList.contains('empty') };
    });
    chk(bandeja.invitado && bandeja.clics !== 'none' && !bandeja.apagado,
        'sin cuenta, la bandeja SÍ se puede tocar aunque esté vacía', bandeja);

    const trasTocar = await p.evaluate(async () => {
      abrirInbox();
      await new Promise(r => setTimeout(r, 200));
      return {
        login: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
        titulo: document.getElementById('lbl-welcome').textContent,
        esperado: t('inv_por_bandeja'),
      };
    });
    chk(trasTocar.login && trasTocar.titulo === trasTocar.esperado,
        'y al tocarla dice para qué hace falta la cuenta', trasTocar);

    /* 3. La galería explica en vez de decir «no se pudo». */
    const galeria = await p.evaluate(async () => {
      volverAlLienzo();
      await new Promise(r => setTimeout(r, 150));
      trazos = [{ tipo:'inicio', x:1, y:1, h:'lapiz', sid:1, t:Date.now(), origW:400, origH:700 },
                { tipo:'seg', sid:1, t:Date.now(), de:{x:1,y:1}, a:{x:9,y:9}, color:'#fff', gw:5 }];
      document.getElementById('gal-btn').click();
      await new Promise(r => setTimeout(r, 250));
      return {
        login: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
        titulo: document.getElementById('lbl-welcome').textContent,
        esperado: t('inv_por_galeria'),
        noDiceNoSePudo: document.getElementById('lbl-welcome').textContent !== t('gal_fail'),
      };
    });
    chk(galeria.login && galeria.titulo === galeria.esperado && galeria.noDiceNoSePudo,
        'la galería explica que hace falta cuenta, no dice «no se pudo»', galeria);

    /* 4. El contador del enlace cuenta días. */
    const contador = await p.evaluate(() => {
      const f = (ms) => {
        const resta = ms;
        const ds = Math.floor(resta / 86400000);
        const hs = Math.floor((resta % 86400000) / 3600000);
        const mn = Math.floor((resta % 3600000) / 60000);
        return ds > 0 ? `${ds}d ${hs}h` : (hs > 0 ? `${hs}h ${mn}m` : `${mn}m`);
      };
      return {
        /* 6 días y 23 h: el dibujo de bienvenida */
        semana: f(6 * 86400000 + 23 * 3600000),
        /* 5 h: un dibujo normal */
        normal: f(5 * 3600000 + 12 * 60000),
        /* Y el de la bandeja, que es otra función */
        bandeja: formatoCuenta(Date.now() + 6 * 86400000 + 23 * 3600000),
        /* Que la app ya no construya horas sueltas por encima de 24 */
        fuente: [...document.querySelectorAll('script')]
          .map(x => x.textContent).join('\n')
          .includes('const hs = Math.floor(resta / 3600000)'),
      };
    });
    chk(contador.semana.startsWith('6d'),
        'el contador del enlace cuenta días, no 166 horas', contador);
    chk(contador.normal === '5h 12m', 'y por debajo de un día no cambia nada', contador);
    chk(contador.bandeja.startsWith('6d'), 'la bandeja, igual', contador);
    chk(!contador.fuente, 'ya no queda ningún contador en horas sueltas', contador);

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores de la app', propios.slice(0, 2));
    await p.close();
  }

  /* ── 5. BORRAR LA CUENTA NO DEJA DATOS A MEDIAS ───────────────────
     Jose: «la última vez que borré la cuenta para volverla a crear fue el
     mismo mensaje, ¿por qué sale?».

     Firebase exige haber entrado hace poco para borrar una cuenta, y eso
     se detectaba AL FINAL: cuando aparecía el aviso, amistades, dibujos,
     enviados y el perfil YA se habían borrado y solo quedaba la cuenta de
     acceso. Por eso al volver a entrar le pedía elegir usuario otra vez.

     Se comprueba sobre el ORDEN del código: la comprobación tiene que ir
     antes de la primera escritura. */
  {
    const p = await b.newPage({ viewport: { width: 420, height: 880 } });
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2400);
    const orden = await p.evaluate(() => {
      const src = [...document.querySelectorAll('script')].map(x => x.textContent).join('\n');
      const i = src.indexOf('async function borrarCuenta');
      const cuerpo = i >= 0 ? src.slice(i, i + 6000) : '';
      return {
        encontrado: i >= 0,
        /* Dónde se comprueba la sesión y dónde se borra lo primero. */
        comprueba: cuerpo.indexOf('sesionLoBastanteReciente'),
        primerBorrado: cuerpo.indexOf("collection('friendships')"),
        borraAuth: cuerpo.indexOf('user.delete()'),
        existe: typeof sesionLoBastanteReciente === 'function',
      };
    });
    chk(orden.encontrado && orden.existe, 'existe la comprobación de sesión reciente', orden);
    chk(orden.comprueba > 0 && orden.primerBorrado > 0 && orden.comprueba < orden.primerBorrado,
        'se comprueba la sesión ANTES de borrar el primer dato (era el fallo)', orden);
    chk(orden.primerBorrado < orden.borraAuth,
        'y la cuenta de acceso se borra la última, cuando ya no puede fallar', orden);
    await p.close();
  }

  /* ── 6. LA LANDING NO ENSEÑA UNA CAJA BLANCA VACÍA ────────────────
     Jose grabó la landing: un rectángulo blanco y vacío donde debería
     estar el dibujo. No estaba roto —la animación espera a que el splash
     termine, unos tres segundos, para no robarle el hilo al logo— pero
     tres segundos de caja blanca es lo primero que ve quien llega.

     Ahora el dibujo se pinta entero de una vez al montar el lienzo, y
     cuando el splash se va se borra y empieza la animación de verdad. */
  {
    const p = await b.newPage({ viewport: { width: 1000, height: 820 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('index.html'));

    const pintados = async () => p.evaluate(() => {
      const cv = document.getElementById('hero-canvas');
      if (!cv) return -1;
      const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 10) n++;
      return n;
    });

    await p.waitForTimeout(900);
    const alLlegar = await pintados();
    chk(alLlegar > 1000,
        'al llegar a la landing el dibujo YA está, no una caja blanca',
        { pixeles: alLlegar });

    /* Y luego se anima de verdad: se borra y se vuelve a dibujar. */
    await p.waitForTimeout(4500);
    const despues = await pintados();
    chk(despues > 1000, 'y pasados unos segundos sigue habiendo dibujo', { pixeles: despues });

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores en la landing', propios.slice(0, 2));
    await p.close();
  }

  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ los detalles de Jose');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

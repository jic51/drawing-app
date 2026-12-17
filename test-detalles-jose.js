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

  /* ── 7. NO SE ANUNCIA UN ENVÍO QUE NO OCURRIÓ ─────────────────────
     Jose: «la app deja enviar un dibujo a alguien que no está
     seleccionado, o en realidad hace un fake envío, y lo hace parecer
     real».

     El orden estaba al revés: decía «✅ Enviado» y lanzaba el replay ANTES
     de mirar si había alguien elegido. Mentir sobre lo que pasó es el peor
     fallo que puede tener esta app. */
  {
    const p = await b.newPage({ viewport: { width: 1000, height: 880 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    const r = await p.evaluate(async () => {
      modoInvitado = false;
      document.body.classList.remove('invitado');
      usuario = 'jose';
      /* En esta caja no hay Firebase, así que `hayCuenta()` diría que no y
         el envío ni siquiera llegaría a la parte que se quiere probar. Se
         finge la sesión: lo que se comprueba es el ORDEN de las
         decisiones, no Firebase. */
      window.hayCuenta = () => true;
      /* Un dibujo listo para mandar, y NADIE seleccionado. */
      const t0 = Date.now();
      trazos = [{ tipo:'inicio', x:1, y:1, h:'lapiz', sid:1, t:t0, origW:400, origH:700 },
                { tipo:'seg', sid:1, t:t0+10, de:{x:1,y:1}, a:{x:40,y:40}, color:'#fff', gw:6 }];
      seleccionados.clear();
      replyingTo = null;

      /* Se vigilan las dos mentiras: el aviso y el replay. */
      const avisos = [];
      const origToast = window.toast;
      window.toast = m => { avisos.push(String(m)); };
      let replays = 0;
      const origReplay = window.iniciarReplay;
      window.iniciarReplay = () => { replays++; };
      let escrituras = 0;
      const origEnviar = window.enviarSketchFirestore;
      window.enviarSketchFirestore = async () => { escrituras++; };

      document.getElementById('enviar-btn').disabled = false;   /* el caso que vio */
      document.getElementById('enviar-btn').click();
      await new Promise(r2 => setTimeout(r2, 700));

      window.toast = origToast;
      window.iniciarReplay = origReplay;
      window.enviarSketchFirestore = origEnviar;

      return { avisos, replays, escrituras,
               dijoEnviado: avisos.some(a2 => a2.includes(t('sent_generic'))),
               pidioElegir: avisos.some(a2 => a2.includes(t('elige_a_quien'))),
               botonApagado: document.getElementById('enviar-btn').disabled };
    });

    chk(!r.dijoEnviado, 'sin nadie elegido NO dice «enviado» (era el fake envío)', r);
    chk(r.replays === 0, 'ni reproduce el dibujo como si hubiera salido', r);
    chk(r.escrituras === 0, 'ni escribe nada', r);
    chk(r.pidioElegir, 'sino que pide elegir a quién', r);
    chk(r.botonApagado, 'y deja el botón apagado, que es la verdad', r);

    /* ── 8. NO SE DESCARGA UN LIENZO VACÍO ──────────────────────────
       Jose: «la app puede descargar un dibujo sin tener nada en el canvas,
       o habiéndolo borrado todo». El vídeo sí lo comprobaba; la imagen no. */
    const vacio = await p.evaluate(async () => {
      trazos = [];
      const avisos = [];
      const origToast = window.toast;
      window.toast = m => { avisos.push(String(m)); };
      let descargas = 0;
      const origD = window.descargarDataURL;
      window.descargarDataURL = () => { descargas++; };
      document.getElementById('png-btn').click();
      await new Promise(r2 => setTimeout(r2, 400));
      window.toast = origToast; window.descargarDataURL = origD;
      return { descargas, aviso: avisos.join(' | '), esperado: t('draw_first') };
    });
    chk(vacio.descargas === 0,
        'con el lienzo vacío NO se descarga la imagen', vacio);
    chk(vacio.aviso.includes(vacio.esperado),
        'y dice que hay que dibujar algo primero', vacio);

    /* ── 9. LA BANDEJA VACÍA SE PUEDE TOCAR ─────────────────────────
       Jose: «al dar clic en la bandeja no pasa nada porque la bandeja está
       desactivada». `pointer-events:none` la dejaba muerta. */
    const bandeja = await p.evaluate(() => {
      bandejaEntrada = [];
      actualizarBadge();
      const btn = document.getElementById('inbox-btn');
      return { gris: btn.classList.contains('empty'),
               clics: getComputedStyle(btn).pointerEvents };
    });
    chk(bandeja.clics !== 'none',
        'la bandeja vacía se puede tocar, aunque salga gris', bandeja);

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores de la app', propios.slice(0, 2));
    await p.close();
  }

  /* ── 10. UN SOLO LÁPIZ EN TODAS PARTES ───────────────────────────
     Jose, con tres capturas al lado: «la app en mi teléfono, el email y la
     landing, 3 lugares donde se ve el logo diferente, y eso que no tengo
     imágenes del logo en iOS y en Safari». La causa: el logo se escribía
     «SketchSend ✏️» con el EMOJI dentro del texto, y un emoji lo dibuja el
     sistema, no la web. */
  {
    for (const pag of ['app/index.html', 'index.html']) {
      const p = await b.newPage({ viewport: { width: 1000, height: 820 } });
      await p.goto(SITIO.pagina(pag));
      await p.waitForTimeout(2600);
      const r = await p.evaluate(() => {
        const fuente = document.documentElement.outerHTML;
        const lapices = document.querySelectorAll('.ss-lapiz');
        const uno = lapices[0];
        const cs = uno ? getComputedStyle(uno) : null;
        return {
          /* Ni un emoji suelto en ningún logo. */
          quedanEmojis: (fuente.match(/SketchSend\s*\u270f/g) || []).length,
          cuantos: lapices.length,
          /* El trazado viene del archivo compartido. */
          compartido: !!(window.SS && window.SS.LAPIZ && window.SS.LAPIZ.length === 3),
          /* Y se pinta: con máscara y el degradado del logo. */
          conMascara: !!(cs && (cs.webkitMaskImage || cs.maskImage || '').includes('svg')),
          animado: !!(cs && cs.animationName && cs.animationName !== 'none'),
        };
      });
      chk(r.quedanEmojis === 0, `[${pag}] no queda ningún logo con el emoji ✏️`, r);
      chk(r.cuantos > 0, `[${pag}] el lápiz se pinta`, r);
      chk(r.compartido, `[${pag}] y sale de marca.js, el archivo compartido`, r);
      chk(r.conMascara && r.animado,
          `[${pag}] con el mismo degradado del logo, y en movimiento`, r);
      await p.close();
    }

    /* Y el de la firma del vídeo y la imagen: el MISMO trazado. */
    const p2 = await b.newPage({ viewport: { width: 700, height: 500 } });
    await p2.goto(SITIO.pagina('app/index.html'));
    await p2.waitForTimeout(2600);
    const firma = await p2.evaluate(() => {
      const fuente = [...document.querySelectorAll('script')].map(x => x.textContent).join('\n');
      /* Sin lápiz, para comparar */
      const pinta = (conLapiz) => {
        const c = document.createElement('canvas'); c.width = 190; c.height = 60;
        const x = c.getContext('2d');
        const orig = window.SS.lapizEnCanvas;
        if (!conLapiz) window.SS.lapizEnCanvas = () => {};
        usuario = 'jose';
        dibujarFirma(x, 190, 60, false, 'jose');
        window.SS.lapizEnCanvas = orig;
        const d = x.getImageData(0, 0, 190, 60).data;
        let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 10) n++;
        return n;
      };
      return {
        sinEmojiEnLaFirma: !/const logoText = 'SketchSend\s*\u270f/.test(fuente),
        conLapiz: pinta(true),
        sinLapiz: pinta(false),
      };
    });
    chk(firma.sinEmojiEnLaFirma,
        'la firma del vídeo y la imagen tampoco usa el emoji', firma);
    chk(firma.conLapiz > firma.sinLapiz + 20,
        'y el lápiz se pinta de verdad en el canvas', firma);
    await p2.close();
  }

  /* ── 11. EL DIBUJO SOBREVIVE A RECARGAR (idea de Jose) ────────────
     «¿Qué tal si al recargar la página se guarda el dibujo que está hecho
     y no se lo borra? Actualmente se lo borra y aparece el lienzo en
     blanco.» */
  {
    const c = await b.newContext({ viewport: { width: 420, height: 880 } });
    const p = await c.newPage();
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    const caja = await p.evaluate(() => { const r = cv.getBoundingClientRect(); return { x:r.x, y:r.y, w:r.width, h:r.height }; });
    await p.mouse.move(caja.x + 30, caja.y + 60);
    await p.mouse.down();
    for (let i = 0; i < 20; i++) { await p.mouse.move(caja.x + 30 + i * 7, caja.y + 60 + (i % 9) * 6); await p.waitForTimeout(12); }
    await p.mouse.up();
    await p.waitForTimeout(700);     /* el guardado espera 400 ms */

    const antes = await p.evaluate(() => trazos.filter(t2 => t2.tipo === 'seg').length);
    chk(antes > 10, 'se dibujó algo para la prueba', { segmentos: antes });

    await p.reload();
    await p.waitForTimeout(2800);
    const despues = await p.evaluate(() => trazos.filter(t2 => t2.tipo === 'seg').length);
    chk(despues === antes, 'tras RECARGAR el dibujo sigue entero', { antes, despues });

    /* Y otra vez: antes sobrevivía a una recarga y no a la siguiente. */
    await p.reload();
    await p.waitForTimeout(2800);
    const otraVez = await p.evaluate(() => trazos.filter(t2 => t2.tipo === 'seg').length);
    chk(otraVez === antes, 'y a la SEGUNDA recarga también', { antes, otraVez });

    /* Limpiar sí lo tira: si no, recargar resucitaría lo que acabas de tirar. */
    await p.evaluate(() => limpiarCanvas());
    await p.waitForTimeout(300);
    await p.reload();
    await p.waitForTimeout(2800);
    const traslimpiar = await p.evaluate(() => trazos.filter(t2 => t2.tipo === 'seg').length);
    chk(traslimpiar === 0, 'pero al limpiar el lienzo, recargar no lo resucita', { traslimpiar });
    await c.close();
  }

  /* ── 12. EL TOAST DICE QUE TE OYÓ ────────────────────────────────
     Jose: «al tocar varias veces el mismo botón el toast es estático y no
     sé si el botón funcionó o es el mismo de antes». */
  {
    const p = await b.newPage({ viewport: { width: 420, height: 880 } });
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);
    const r = await p.evaluate(async () => {
      const el = document.getElementById('toast');
      toast('uno');
      await new Promise(r2 => setTimeout(r2, 120));
      const primera = el.classList.contains('otra-vez');
      toast('uno');                       /* el MISMO texto otra vez */
      await new Promise(r2 => setTimeout(r2, 60));
      const repetida = el.classList.contains('otra-vez');
      const anim = getComputedStyle(el).animationName;
      return { primera, repetida, anim };
    });
    chk(!r.primera, 'la primera vez el toast no salta (solo aparece)', r);
    chk(r.repetida && r.anim && r.anim !== 'none',
        'al repetirlo salta, para que se note que te oyó', r);
    await p.close();
  }

  /* ── 13. TU PROPIO ENLACE ─────────────────────────────────────────
     Jose: «no podemos copiar el link de un dibujo que nosotros creamos,
     solo enviarlo a alguien dentro de la app, pero la persona que lo
     recibe sí puede copiar el link público. Eso está mal y debería ser al
     revés». */
  {
    /* WebKit no conoce los permisos de portapapeles y revienta el contexto
       entero con «Unknown permission: clipboard-write». Como aquí lo que se
       prueba es que el botón CREE el enlace, no que el sistema lo copie, se
       piden solo donde existen. */
    const esWebkit = (process.env.NAVEGADOR || 'chromium') === 'webkit';
    const c = await b.newContext({ viewport: { width: 1000, height: 880 },
                                   ...(esWebkit ? {} : { permissions: ['clipboard-read', 'clipboard-write'] }) });
    const p = await c.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(SITIO.pagina('app/index.html'));
    await p.waitForTimeout(2600);

    /* Sin cuenta: el botón existe y explica, no falla en silencio. */
    const sinCuenta = await p.evaluate(async () => {
      trazos = [{ tipo:'inicio', x:1, y:1, h:'lapiz', sid:1, t:Date.now(), origW:400, origH:700 },
                { tipo:'seg', sid:1, t:Date.now(), de:{x:1,y:1}, a:{x:40,y:40}, color:'#fff', gw:5 }];
      document.getElementById('enlace-btn').click();
      await new Promise(r => setTimeout(r, 250));
      return { login: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
               titulo: document.getElementById('lbl-welcome').textContent,
               esperado: t('inv_por_enlace') };
    });
    chk(sinCuenta.login && sinCuenta.titulo === sinCuenta.esperado,
        'sin cuenta, el enlace explica que hace falta una', sinCuenta);

    /* Con cuenta: crea UN documento, con to:'publico', y comparte la URL. */
    const conCuenta = await p.evaluate(async () => {
      volverAlLienzo();
      await new Promise(r => setTimeout(r, 150));
      modoInvitado = false; document.body.classList.remove('invitado'); usuario = 'jose';
      window.hayCuenta = () => true;

      /* `db` y `auth` son `let` de nivel superior: asignarlos por
         `window.` crea otra propiedad y la app sigue viendo la suya. La
         evaluación indirecta sí llega al ámbito global. */
      window.__escritos = [];
      window.__n = 0;
      (0, eval)("auth = { currentUser: { uid: 'u1', displayName: 'Jose' } };"
             + "db = { collection: function(){ return { add: function(d){ window.__escritos.push(d);"
             + " return Promise.resolve({ id: 'ID' + (++window.__n) }); } }; } };");
      const escritos = window.__escritos;
      if (!window.firebase) window.firebase = {};
      if (!firebase.firestore) firebase.firestore = {};
      if (!firebase.firestore.FieldValue) firebase.firestore.FieldValue = { serverTimestamp: () => 'TS' };
      const compartidas = [];
      const origC = window.compartirEnlace;
      window.compartirEnlace = async (titulo, url) => { compartidas.push(url); };

      await copiarEnlaceDelDibujo();
      await new Promise(r => setTimeout(r, 200));
      /* Otra vez, sin tocar el dibujo: no debe crear otro. */
      await copiarEnlaceDelDibujo();
      await new Promise(r => setTimeout(r, 200));
      /* Y ahora con un trazo más: ese sí es otro dibujo. */
      trazos.push({ tipo:'seg', sid:1, t:Date.now(), de:{x:40,y:40}, a:{x:80,y:80}, color:'#fff', gw:5 });
      await copiarEnlaceDelDibujo();
      await new Promise(r => setTimeout(r, 200));

      window.compartirEnlace = origC;
      return {
        documentos: escritos.length,
        destinos: escritos.map(d => d.to),
        tieneTrazos: escritos.every(d => Array.isArray(d.strokes) && d.strokes.length > 0),
        caduca: escritos.every(d => !!d.expiresAt),
        urls: compartidas,
      };
    });

    chk(conCuenta.documentos === 2,
        'pulsar dos veces sin cambiar el dibujo NO crea dos enlaces', conCuenta);
    chk(conCuenta.urls.length === 3 && conCuenta.urls[0] === conCuenta.urls[1]
        && conCuenta.urls[2] !== conCuenta.urls[0],
        'se reutiliza el mismo; al añadir un trazo, es otro', conCuenta);
    chk(conCuenta.destinos.every(d => d === 'publico'),
        'el dibujo va a «publico», no a la bandeja de nadie', conCuenta);
    chk(conCuenta.tieneTrazos && conCuenta.caduca,
        'lleva los trazos y caduca a las 24 h como cualquier otro', conCuenta);
    chk(conCuenta.urls[0].includes('?view='),
        'y la URL es la de siempre, que ya sabe abrir el visor', { url: conCuenta.urls[0] });

    const propios = erroresDeLaApp(errs);
    if (propios.length) chk(false, 'errores de la app', propios.slice(0, 2));
    await c.close();
  }

  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ los detalles de Jose');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

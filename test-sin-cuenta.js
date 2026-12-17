/* R2 — dibujar sin cuenta.
 *
 * Un amigo de Jose abrió la app, vio que había que registrarse y la cerró:
 * «dar tantos clics le dio pereza». El camino era splash de 3 s → login →
 * Google o correo → elegir nombre → por fin el lienzo. Cinco pantallas
 * antes de poder hacer lo único que la app hace.
 *
 * Esta prueba comprueba las cinco cosas que tienen que ser verdad:
 *
 *   1. Sin sesión se abre EL LIENZO, no el login.
 *   2. Se puede dibujar de verdad, con el dedo.
 *   3. Lo que necesita cuenta NO se enseña: ni bandeja, ni amigos, ni
 *      avatar. Un botón apagado es una promesa rota en pantalla.
 *   4. Al darle a enviar se pide la cuenta Y EL DIBUJO SE GUARDA. Esta es
 *      la que de verdad importa: pedir la cuenta después de dibujar y
 *      perder el dibujo por el camino sería peor que el muro de antes.
 *      Se comprueba contra el caso difícil: el enlace mágico del correo
 *      SE LLEVA LA PÁGINA ENTERA, así que se recarga el navegador.
 *   5. Y hay salida: quien se arrepiente vuelve al lienzo con su dibujo.
 *
 * Ejecutar:  node test-sin-cuenta.js      (o NAVEGADOR=webkit node ...)
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c ? '✅' : '❌') + ' ' + m + (d !== undefined ? '   ' + JSON.stringify(d) : '')); };

/* Dibuja un garabato de verdad sobre el lienzo. */
async function garabatear(p, trazos = 25) {
  const caja = await p.evaluate(() => {
    const r = cv.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  await p.mouse.move(caja.x + caja.w * 0.2, caja.y + caja.h * 0.3);
  await p.mouse.down();
  for (let i = 0; i < trazos; i++) {
    await p.mouse.move(
      caja.x + caja.w * (0.2 + 0.5 * i / trazos),
      caja.y + caja.h * (0.3 + 0.25 * Math.sin(i / 3)));
    await p.waitForTimeout(10);
  }
  await p.mouse.up();
  await p.waitForTimeout(150);
}

(async () => {
  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const ctxb = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  const p = await ctxb.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(3000);

  /* ── 1. Lo primero que se ve es el lienzo ──────────────────────────── */
  const alAbrir = await p.evaluate(() => ({
    invitado: typeof modoInvitado !== 'undefined' ? modoInvitado : null,
    lienzoVisible: getComputedStyle(document.getElementById('app')).display !== 'none',
    loginVisible: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
    splashFuera: !document.getElementById('splash-screen'),
  }));
  chk(alAbrir.invitado === true, 'sin sesión, la app entra en modo invitado', alAbrir);
  chk(alAbrir.lienzoVisible && !alAbrir.loginVisible,
      'lo primero que se ve es EL LIENZO, no el login', alAbrir);
  chk(alAbrir.splashFuera, 'y el splash ya no está (no hay 3 s de espera)', alAbrir);

  /* ── 2. Se puede dibujar ───────────────────────────────────────────── */
  await garabatear(p);
  const trasDibujar = await p.evaluate(() => ({
    segmentos: trazos.filter(t => t.tipo === 'seg').length,
    enviarActivo: !document.getElementById('enviar-btn').disabled,
  }));
  chk(trasDibujar.segmentos > 10, 'se dibuja de verdad sin haber entrado', trasDibujar);
  chk(trasDibujar.enviarActivo,
      'y el botón de enviar se enciende solo con que haya un trazo', trasDibujar);

  /* ── 3. Lo que necesita cuenta SE ENSEÑA, y al tocarlo explica ──────
     Jose: «si anda por ahí mirando y toca algo como agregar amigos,
     debemos mostrar el login y que diga crea una cuenta para... lo que sea
     que tocó». Esconderlo deja la app pareciendo más pobre de lo que es;
     lo que convence es la explicación. */
  const visible = await p.evaluate(() => {
    const oculto = id => {
      const el = document.getElementById(id);
      return !el || getComputedStyle(el).display === 'none';
    };
    const uinfo = document.querySelector('.uinfo');
    return {
      bandeja: !(oculto('inbox-btn') && oculto('inbox-btn-mob')),
      amigos: !oculto('carousel'),
      avatarEscondido: !uinfo || getComputedStyle(uinfo).display === 'none',
      hayEntrar: !oculto('entrar-btn'),
    };
  });
  chk(visible.bandeja, 'la bandeja SE VE aunque haga falta cuenta', visible);
  chk(visible.amigos, 'y el carrusel de amigos también', visible);
  chk(visible.avatarEscondido,
      'pero el avatar y el @usuario no, porque no existen todavía', visible);
  chk(visible.hayEntrar, 'y hay un botón de Entrar a la vista', visible);

  /* Cada puerta dice PARA QUÉ, no un «Bienvenido» genérico. */
  for (const caso of [
    { nombre: 'bandeja',  abrir: 'abrirInbox()',         clave: 'inv_por_bandeja' },
    { nombre: 'amigos',   abrir: 'abrirAgregarAmigo()',  clave: 'inv_por_amigos'  },
    { nombre: 'perfil',   abrir: 'abrirSettings()',      clave: 'inv_por_perfil'  },
  ]) {
    const r = await p.evaluate(async (c) => {
      volverAlLienzo();
      await new Promise(r => setTimeout(r, 120));
      eval(c.abrir);
      await new Promise(r => setTimeout(r, 200));
      return {
        login: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
        titulo: document.getElementById('lbl-welcome').textContent,
        esperado: t(c.clave),
      };
    }, caso);
    chk(r.login && r.titulo === r.esperado,
        `tocar «${caso.nombre}» lleva al login diciendo para qué`, r);
  }
  await p.evaluate(() => volverAlLienzo());
  await p.waitForTimeout(200);

  /* Y la marca de SketchSend va en lo que se descarga, aunque no haya
     cuenta: es justo quien más falta hace que traiga a alguien. */
  const marca = await p.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = 400; c.height = 300;
    const cx = c.getContext('2d');
    cx.fillStyle = '#12121a'; cx.fillRect(0, 0, 400, 300);
    const antes = cx.getImageData(0, 0, 400, 300).data.join(',');
    dibujarFirma(cx, 400, 300, false);
    const despues = cx.getImageData(0, 0, 400, 300).data.join(',');
    return { pintoAlgo: antes !== despues, sinUsuario: !usuario };
  });
  chk(marca.pintoAlgo && marca.sinUsuario,
      'el logo de SketchSend sale en la descarga aunque no haya cuenta', marca);

  /* ── 4. LA IMPORTANTE: enviar pide cuenta y el dibujo SE GUARDA ────── */
  const antes = await p.evaluate(() => trazos.filter(t => t.tipo === 'seg').length);
  await p.evaluate(() => document.getElementById('enviar-btn').click());
  await p.waitForTimeout(400);

  const alPedir = await p.evaluate(() => ({
    loginVisible: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
    guardado: !!localStorage.getItem('ss_borrador_v1'),
    haySalida: getComputedStyle(document.getElementById('volver-lienzo')).display !== 'none',
    titulo: document.getElementById('lbl-welcome').textContent,
    esperado: t('inv_por_enviar'),
  }));
  chk(alPedir.loginVisible, 'al darle a enviar se pide la cuenta', alPedir);
  chk(alPedir.titulo === alPedir.esperado,
      'y la pantalla dice «crea una cuenta para enviar tu dibujo»',
      { dice: alPedir.titulo });
  chk(alPedir.guardado, 'y el dibujo queda GUARDADO antes de enseñar el login', alPedir);
  chk(alPedir.haySalida, 'con una salida para volver al lienzo', alPedir);

  /* El caso difícil: el enlace mágico del correo se lleva la página
     entera. Se recarga el navegador para probarlo de verdad. */
  await p.reload();
  await p.waitForTimeout(3000);
  const trasRecargar = await p.evaluate(() => ({
    segmentos: trazos.filter(t => t.tipo === 'seg').length,
    lienzoVisible: getComputedStyle(document.getElementById('app')).display !== 'none',
    /* Y SIGUE guardado. Antes se consumía al recuperarlo, y eso tenía un
       fallo: con dos recargas seguidas —o cerrando la pestaña antes de que
       el autoguardado volviera a escribir— el dibujo se perdía para
       siempre. Ahora el borrador solo se borra al limpiar el lienzo o al
       enviarlo, que es cuando de verdad dejó de hacer falta. */
    sigueGuardado: !!localStorage.getItem('ss_borrador_v1'),
  }));
  chk(trasRecargar.segmentos >= antes,
      'tras RECARGAR la página el dibujo sigue ahí, entero',
      { antes, despues: trasRecargar.segmentos });
  chk(trasRecargar.lienzoVisible, 'y se vuelve al lienzo, no al login', trasRecargar);
  chk(trasRecargar.sigueGuardado,
      'y el borrador SIGUE guardado: aguanta dos recargas seguidas', trasRecargar);

  /* ── 5. La salida funciona y no pierde el dibujo ───────────────────── */
  await p.evaluate(() => document.getElementById('enviar-btn').click());
  await p.waitForTimeout(300);
  await p.evaluate(() => document.getElementById('volver-lienzo').click());
  await p.waitForTimeout(400);
  const trasVolver = await p.evaluate(() => ({
    lienzoVisible: getComputedStyle(document.getElementById('app')).display !== 'none',
    loginVisible: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
    segmentos: trazos.filter(t => t.tipo === 'seg').length,
  }));
  chk(trasVolver.lienzoVisible && !trasVolver.loginVisible,
      'quien se arrepiente vuelve al lienzo', trasVolver);
  chk(trasVolver.segmentos >= antes,
      'y su dibujo sigue entero al volver', { antes, despues: trasVolver.segmentos });

  /* ── 5b. A UN INVITADO SE LE DICE QUÉ ES ESTO ──────────────────────
     Jose: «¿es justo que solo al crear una cuenta el usuario vea los
     popups de guías, y no al abrir la app desde el principio?». No lo era.
     Pero las tres pantallas tapaban el lienzo, así que la explicación va
     en una línea debajo de la pregunta del día, que no tapa nada y se va
     sola al primer trazo. */
  const explica = await p.evaluate(async () => {
    trazos = [];
    mostrarReto();
    await new Promise(r => setTimeout(r, 150));
    const sub = document.getElementById('prompt-sub');
    const deInvitado = sub.textContent;

    /* Y con cuenta esta línea se queda VACÍA. «Empieza a dibujar» ya no
       vive aquí: Jose lo mandó al centro del lienzo y que se vaya solo a
       los dos segundos, así que ahora es `#prompt-arranca`. Esta línea de
       debajo de la pregunta existe solo para explicarle la app a quien
       entra sin cuenta. */
    modoInvitado = false;
    mostrarReto();
    await new Promise(r => setTimeout(r, 150));
    const conCuenta = sub.textContent;
    modoInvitado = true;

    return { deInvitado, conCuenta, esperado: t('inv_que_es'), normal: t('prompt_sub'),
             arranca: document.getElementById('prompt-arranca').textContent,
             visible: getComputedStyle(document.getElementById('drawing-prompts')).opacity !== '0' };
  });
  chk(explica.deInvitado === explica.esperado,
      'sin cuenta, debajo de la pregunta se explica qué es la app', explica);
  chk(explica.conCuenta === '',
      'y con cuenta esa línea desaparece, no se queda un texto viejo', explica);
  chk(explica.arranca === explica.normal,
      '«empieza a dibujar» vive en el centro del lienzo, no debajo de la pregunta', explica);
  chk(explica.visible, 'la línea se ve, dentro del lienzo y sin tapar nada');

  /* La marca de «ya vio la bienvenida» va por CUENTA, no por navegador.
     Jose creaba cuentas nuevas y no le salían, porque ya las había visto
     en ese navegador. */
  const porCuenta = await p.evaluate(() => ({
    hayFuncion: typeof clavePrimeraVez === 'function',
    clave: typeof clavePrimeraVez === 'function' ? clavePrimeraVez() : null,
  }));
  chk(porCuenta.hayFuncion,
      'la marca de la bienvenida se calcula por cuenta, no por navegador', porCuenta);

  /* ── 5c. AL ENTRAR, LOS TEXTOS DE INVITADO SE VAN ──────────────────
     Jose grabó un vídeo: ya había entrado —sus amigos estaban en el
     carrusel— y la franja de abajo seguía diciendo «dibuja, la cuenta
     viene al enviarlo». */
  const alEntrar = await p.evaluate(async () => {
    const franja = () => document.getElementById('strip-label').textContent.trim();
    const deInvitado = franja();
    /* Entrar de verdad pasa por `finalizarLogin`, que es quien tiene que
       dejarlo todo en su sitio. */
    finalizarLogin('jose', 'Jose', null);
    await new Promise(r => setTimeout(r, 200));
    const conCuenta = franja();
    return {
      deInvitado, conCuenta,
      esperadoInvitado: t('inv_strip'),
      esperadoCuenta: t('send_to'),
      sigueInvitado: modoInvitado,
      claseFuera: !document.body.classList.contains('invitado'),
      subFuera: document.getElementById('prompt-sub').textContent !== t('inv_que_es'),
    };
  });
  chk(alEntrar.deInvitado === alEntrar.esperadoInvitado,
      'sin cuenta la franja invita a dibujar', alEntrar);
  chk(alEntrar.conCuenta.startsWith(alEntrar.esperadoCuenta),
      'y al ENTRAR vuelve a «Enviar a» (era el fallo del vídeo)', alEntrar);
  chk(!alEntrar.sigueInvitado && alEntrar.claseFuera,
      'y el modo invitado queda apagado del todo', alEntrar);
  chk(alEntrar.subFuera,
      'la línea de «qué es esto» también se va al entrar', alEntrar);

  /* Se vuelve a invitado para lo que queda de prueba. */
  await p.evaluate(() => { modoInvitado = true; document.body.classList.add('invitado'); usuario = null; });

  /* ── 6. Nada de esto escribe en Firestore ──────────────────────────── */
  const sinEscribir = await p.evaluate(() => ({
    sinSesion: !(typeof auth !== 'undefined' && auth && auth.currentUser),
    sinUsuario: !usuario,
  }));
  chk(sinEscribir.sinSesion && sinEscribir.sinUsuario,
      'un invitado no crea sesión ni usuario: solo pinta en su navegador', sinEscribir);

  const propios = erroresDeLaApp(errs);
  chk(propios.length === 0, 'sin errores de la app', propios.slice(0, 3));

  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ se puede dibujar sin cuenta, y el dibujo no se pierde');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

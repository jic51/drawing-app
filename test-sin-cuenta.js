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

  /* ── 3. Lo que necesita cuenta no se enseña ────────────────────────── */
  const escondido = await p.evaluate(() => {
    const oculto = id => {
      const el = document.getElementById(id);
      return !el || getComputedStyle(el).display === 'none';
    };
    const uinfo = document.querySelector('.uinfo');
    return {
      bandeja: oculto('inbox-btn') && oculto('inbox-btn-mob'),
      amigos: oculto('carousel'),
      avatar: !uinfo || getComputedStyle(uinfo).display === 'none',
      hayEntrar: !oculto('entrar-btn'),
    };
  });
  chk(escondido.bandeja, 'la bandeja no se enseña sin cuenta', escondido);
  chk(escondido.amigos, 'el carrusel de amigos tampoco', escondido);
  chk(escondido.avatar, 'ni el avatar ni el @usuario, que no existen todavía', escondido);
  chk(escondido.hayEntrar, 'pero sí hay un botón de Entrar a la vista', escondido);

  /* ── 4. LA IMPORTANTE: enviar pide cuenta y el dibujo SE GUARDA ────── */
  const antes = await p.evaluate(() => trazos.filter(t => t.tipo === 'seg').length);
  await p.evaluate(() => document.getElementById('enviar-btn').click());
  await p.waitForTimeout(400);

  const alPedir = await p.evaluate(() => ({
    loginVisible: getComputedStyle(document.getElementById('auth-screen')).display !== 'none',
    guardado: !!localStorage.getItem('ss_borrador_v1'),
    haySalida: getComputedStyle(document.getElementById('volver-lienzo')).display !== 'none',
  }));
  chk(alPedir.loginVisible, 'al darle a enviar se pide la cuenta', alPedir);
  chk(alPedir.guardado, 'y el dibujo queda GUARDADO antes de enseñar el login', alPedir);
  chk(alPedir.haySalida, 'con una salida para volver al lienzo', alPedir);

  /* El caso difícil: el enlace mágico del correo se lleva la página
     entera. Se recarga el navegador para probarlo de verdad. */
  await p.reload();
  await p.waitForTimeout(3000);
  const trasRecargar = await p.evaluate(() => ({
    segmentos: trazos.filter(t => t.tipo === 'seg').length,
    lienzoVisible: getComputedStyle(document.getElementById('app')).display !== 'none',
    /* Y el borrador ya no está guardado: se consume al recuperarlo, para
       que un dibujo viejo no reaparezca en cada arranque. */
    yaNoEstaGuardado: !localStorage.getItem('ss_borrador_v1'),
  }));
  chk(trasRecargar.segmentos >= antes,
      'tras RECARGAR la página el dibujo sigue ahí, entero',
      { antes, despues: trasRecargar.segmentos });
  chk(trasRecargar.lienzoVisible, 'y se vuelve al lienzo, no al login', trasRecargar);
  chk(trasRecargar.yaNoEstaGuardado,
      'el borrador se consume al recuperarlo, no se repite cada vez', trasRecargar);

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

/* Prueba: las rutas del sitio.

   La raíz es la landing y la app vive en /app/. Lo delicado es que hasta
   ahora la app estaba en la raíz, así que TODOS los enlaces ya compartidos
   apuntan ahí: ver un dibujo, agregar a alguien, abrir un perfil y entrar
   por correo. Si la landing se quedara con ellos, cada uno de esos enlaces
   dejaría de funcionar sin que nada pareciera estar roto.

   Levanta un servidor de verdad a propósito: con file:// las rutas de
   carpeta no se comportan como en GitHub Pages y la prueba no diría nada.

   Ejecutar:  node test-routing.js   (desde la raíz del proyecto)
*/
/* El navegador sale de la variable NAVEGADOR: "chromium" por defecto,
   "webkit" para el motor de Safari. Probar solo en Chrome no dice nada de
   iOS, y esta app ya se rompió ahí varias veces. */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const path = require('path');
let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

/* Un servidor de verdad: con file:// las rutas de carpeta no se comportan
   como en GitHub Pages y la prueba no diría nada útil. */
const http = require('http'), fs = require('fs');
/* La raíz del sitio es el proyecto, no la carpeta de este script. */
const RAIZ = process.cwd();
const TIPOS = { '.html':'text/html', '.js':'text/javascript', '.json':'application/json',
                '.png':'image/png', '.svg':'image/svg+xml' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const abs = path.join(RAIZ, p);
  if (!abs.startsWith(RAIZ) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
    res.writeHead(404); res.end('404'); return;
  }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(abs)] || 'application/octet-stream' });
  fs.createReadStream(abs).pipe(res);
});

(async () => {
  await new Promise(r => srv.listen(0, r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await NAVEGADOR.launch();

  const visita = async (ruta, esperaRedir, comoInstalada) => {
    const p = await b.newPage({ viewport: { width: 1100, height: 800 } });
    /* Hacerse pasar por la app instalada. Va con addInitScript porque el
       guion de la raíz corre antes que nada: puesto después, ya habría
       decidido. */
    if (comoInstalada) await p.addInitScript(() => {
      const orig = window.matchMedia;
      window.matchMedia = q => /display-mode:\s*standalone/.test(q)
        ? { matches: true, media: q, addListener() {}, removeListener() {},
            addEventListener() {}, removeEventListener() {} }
        : orig.call(window, q);
    });
    await p.goto(base + ruta);
    await p.waitForTimeout(esperaRedir ? 1800 : 1200);
    const r = await p.evaluate(() => ({
      url: location.pathname + location.search,
      // ¿qué página es? la landing tiene el hero; la app, el lienzo
      esLanding: !!document.querySelector('.hero-logo'),
      esApp: !!document.getElementById('canvas'),
      verVisible: !!document.querySelector('#viewer-screen.activo'),
    }));
    await p.close();
    return r;
  };

  console.log('— La raíz es la landing —');
  let r = await visita('/');
  chk(r.esLanding && !r.esApp, 'sketch-send.com → la landing', r);

  console.log('\n— /app/ es la app —');
  r = await visita('/app/');
  chk(r.esApp && !r.esLanding, 'sketch-send.com/app → la app', r);

  console.log('\n— Enlaces ya compartidos (apuntan a la raíz) —');
  for (const [q, nombre] of [['?view=ABCdef123456789', 'ver un dibujo'],
                             ['?add=ABC12345', 'agregar a alguien'],
                             ['?u=joselo', 'perfil']]) {
    r = await visita('/' + q, true);
    chk(r.url.startsWith('/app/') && r.esApp,
        nombre + ' (' + q + ') llega a la app', { acaba_en: r.url });
    chk(r.url.includes(q.slice(1)), 'y conserva el parámetro', r.url);
  }

  console.log('\n— /landing.html de siempre —');
  r = await visita('/landing.html', true);
  chk(r.esLanding && r.url === '/', 'redirige a la raíz', r);

  /* Jose: «deberían llevarme a la landing en el navegador, no abrir el
     navegador en la página de la misma app, eso no tiene sentido».
     Pasaba esto: desde la app instalada, el logo y «Sitio web» abren la
     raíz; la raíz se seguía viendo como `standalone` —Chrome abre los
     enlaces de una PWA en una pestaña que hereda ese modo— y rebotaba a
     /app/. O sea: pedías la web y te salía otra vez la app. */
  console.log('\n— Desde la app instalada —');
  r = await visita('/', true, true);
  chk(r.url.startsWith('/app/') && r.esApp,
      'el acceso directo de la raíz sigue abriendo la app', r);

  r = await visita('/?web=1', false, true);
  chk(r.esLanding && !r.esApp,
      'pero con ?web=1 se queda en la landing, que es lo que se pidió', r);

  console.log('\n— Y los enlaces de la app lo llevan —');
  const fs2 = require('fs');
  const APP = fs2.readFileSync(path.join(RAIZ, 'app/sketchsendv14.html'), 'utf8');
  chk(!/href="\.\.\/"/.test(APP),
      'ningún enlace a la landing se quedó sin el ?web=1',
      (APP.match(/href="\.\.\/"[^>]*/g) || []).slice(0, 3));
  chk((APP.match(/href="\.\.\/\?web=1"/g) || []).length >= 3,
      'el logo y las dos partes de «Sitio web» lo llevan',
      (APP.match(/href="\.\.\/\?web=1"/g) || []).length);
  chk(fs2.readFileSync(path.join(RAIZ, 'app/index.html'), 'utf8') === APP,
      'y app/index.html es copia exacta: es el que se publica');

  await b.close(); srv.close();
  console.log(f ? '\n❌ ' + f + ' fallos' : '\n✅ rutas correctas');
  process.exit(f ? 1 : 0);
})();

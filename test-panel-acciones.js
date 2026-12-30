/* El panel que ACTÚA.
 *
 * Jose: «la idea del panel es tener y hacer todo desde ahí, no tiene
 * sentido que vea todo pero deba salir de ahí para hacer cosas».
 *
 * Cuatro acciones que no se pueden deshacer: borrar una cuenta, dar o
 * quitar la marca de administrador, borrar un dibujo y avisar a todo el
 * mundo. Lo que esta prueba vigila es justo lo que duele si se deshace:
 *
 *   · Que para borrar una cuenta haya que ESCRIBIR su @usuario, y que
 *     escribirlo mal no llame a nada.
 *   · Que sobre uno mismo no haya botones: borrarte o quitarte la marca
 *     desde aquí te deja fuera del panel de un clic.
 *   · Que lo que la gente escribe —nombres, @usuarios— no se convierta en
 *     HTML al pintarlo.
 *   · Que cada acción mande exactamente lo que dice que manda.
 *
 * Firebase va simulado: esto prueba la página, no el servidor. Lo del
 * servidor lo mira test-panel.js leyendo functions/index.js.
 *
 * Ejecutar:  node test-panel-acciones.js
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir } = require('./test-server');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c?'✅':'❌')+' '+m+(d!==undefined?'   '+JSON.stringify(d):'')); };

/* Un nombre con una etiqueta dentro. Si la página lo pinta tal cual, el
   navegador la ejecuta: es el fallo clásico de un tablero interno, donde
   el texto lo escriben otros y quien lo lee es el dueño. */
const NOMBRE_CON_TRAMPA = '<img src=x onerror="window.__cayo=1">';

(async () => {
  const sitio = await servir();
  const b = await NAVEGADOR.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });

  const LLAMADAS = [];
  await p.exposeFunction('_apunta', d => { LLAMADAS.push(d); });

  await p.addInitScript((nombreTrampa) => {
    const gente = [
      { uid:'U1', usuario:'jose', nombre:'Jose', correo:'j@x.com', zona:'America/Denver',
        creada:Date.now()-9e8, vistoAlFinal:Date.now()-6e5, entroAlFinal:'', amigos:4,
        mando:12, sinAbrir:0, huerfana:false, admin:true },
      { uid:'U2', usuario:'ana', nombre:nombreTrampa, correo:'a@x.com',
        zona:'Europe/Madrid', creada:Date.now()-5e8, vistoAlFinal:Date.now()-9e7,
        entroAlFinal:'', amigos:1, mando:3, sinAbrir:2, huerfana:false, admin:false },
      /* Una cuenta a medio borrar: está en Firestore y ya no en Authentication.
         Sin @usuario, así que para borrarla hay que escribir su uid. */
      { uid:'U3', usuario:'', nombre:'', correo:'', zona:'', creada:0, vistoAlFinal:0,
        entroAlFinal:'', amigos:0, mando:0, sinAbrir:0, huerfana:true, admin:false },
    ];
    const registro = [
      { quien:'U1', accion:'borrarCuenta', sobre:'U9',
        resumen:'cuenta, 2 apodos, 5 dibujos', cuando:Date.now()-3e6 },
      { quien:'U1', accion:'avisarATodos', sobre:'',
        resumen:'14 enviados, 0 fallidos', cuando:Date.now()-9e6 },
    ];
    const vacio = { get: () => Promise.resolve({ empty:true, size:0, docs:[], forEach(){} }),
                    onSnapshot: cb => cb({ empty:true, size:0, docs:[], forEach(){} }) };
    const consulta = () => ({ where:consulta, orderBy:consulta, limit:consulta, ...vacio });
    window.firebase = {
      initializeApp(){},
      app: () => ({ functions: () => ({
        httpsCallable: nombre => (datos) => {
          if (nombre === 'panelAdmin') return Promise.resolve({ data: {
            cuando: Date.now(), gente, registro,
            totales:{ cuentas:3, amistades:2, amistadesPendientes:1, dibujosVivos:7,
                      copiasPublicas:1, privados:2, enviadosVistos:4,
                      enviadosCompartidos:1, administradores:1 } } });
          window._apunta({ nombre, datos });
          return Promise.resolve({ data: { ok:true, resumen:'hecho' } });
        } }) }),
      firestore: () => ({ collection: () => consulta() }),
      auth: () => ({
        /* Asíncrono, como el de verdad. Síncrono, el guion del panel aún no
           se ha ejecutado y `cargarPanel` no existe. */
        onAuthStateChanged(cb) {
          setTimeout(() => cb({ uid:'U1', email:'j@x.com', displayName:'Jose',
            getIdTokenResult: () => Promise.resolve({ claims:{ admin:true } }) }), 0);
        },
        signInWithPopup(){ return Promise.resolve(); },
      }),
    };
    window.firebase.auth.GoogleAuthProvider = function(){};
  }, NOMBRE_CON_TRAMPA);

  const errores = [];
  p.on('pageerror', e => errores.push(String(e)));
  /* Un `alert` dejaría la prueba colgada para siempre. */
  p.on('dialog', d => d.dismiss());

  await p.goto(sitio.url + '/admin.html');
  await p.waitForTimeout(1200);

  /* ── 1. Se carga ──────────────────────────────────────────────────── */
  const r = await p.evaluate(() => ({
    panel: !document.getElementById('panel').hidden,
    filas: document.querySelectorAll('table.gente tbody tr').length,
    registro: document.querySelectorAll('table.registro tr').length,
    cayo: window.__cayo === 1,
    etiquetaViva: !!document.querySelector('table.gente img'),
    dialogo: document.getElementById('confirma').hidden,
  }));
  chk(r.panel, 'el panel se abre con la marca puesta');
  chk(r.filas === 3, 'y pinta a las tres personas', r.filas);
  chk(r.registro === 2, 'y el registro de lo que se ha hecho', r.registro);
  chk(!r.cayo && !r.etiquetaViva,
      'un nombre con una etiqueta dentro se pinta como texto, no se ejecuta',
      { cayo: r.cayo, etiquetaViva: r.etiquetaViva });
  chk(r.dialogo, 'la pregunta de confirmar empieza cerrada');

  /* ── 2. Sobre uno mismo, nada ─────────────────────────────────────── */
  const mia = await p.evaluate(() => {
    const fila = [...document.querySelectorAll('table.gente tbody tr')]
      .find(t => t.textContent.includes('@jose'));
    return { texto: fila.querySelector('td.acciones').textContent.trim(),
             botones: fila.querySelectorAll('td.acciones button').length };
  });
  chk(mia.botones === 0 && mia.texto === 'tú',
      'sobre tu propia cuenta no hay botones: te dejarían fuera del panel', mia);

  /* ── 3. Borrar pide escribir el @usuario ──────────────────────────── */
  await p.click('button[data-que="borrar"][data-uid="U2"]');
  await p.waitForTimeout(150);
  const q = await p.evaluate(() => ({
    abierto: !document.getElementById('confirma').hidden,
    titulo: document.getElementById('confirma-tit').textContent,
    pide: !document.getElementById('confirma-inp').hidden,
    pista: document.getElementById('confirma-inp').placeholder,
  }));
  chk(q.abierto && q.pide, 'borrar una cuenta pregunta y pide escribir algo', q);
  chk(q.titulo.includes('@ana'), 'y dice de quién es la cuenta', q.titulo);
  chk(q.pista.includes('ana'), 'y qué hay que escribir', q.pista);

  await p.fill('#confirma-inp', 'juan');
  await p.click('#confirma-si');
  await p.waitForTimeout(150);
  const mal = await p.evaluate(() => ({
    sigue: !document.getElementById('confirma').hidden,
    err: document.getElementById('confirma-err').textContent,
  }));
  chk(mal.sigue && LLAMADAS.length === 0,
      'escribir otro nombre NO borra nada', { ...mal, llamadas: LLAMADAS.length });

  /* Cancelar tampoco llama. */
  await p.click('#confirma-no');
  await p.waitForTimeout(150);
  chk(LLAMADAS.length === 0, 'y cancelar tampoco', LLAMADAS.length);
  chk(await p.evaluate(() => document.getElementById('confirma').hidden),
      'y la pregunta se cierra al cancelar');

  /* Ahora bien. El `@` de delante sobra y se admite igual. */
  await p.click('button[data-que="borrar"][data-uid="U2"]');
  await p.waitForTimeout(150);
  await p.fill('#confirma-inp', '@ana');
  await p.click('#confirma-si');
  await p.waitForTimeout(400);
  chk(LLAMADAS.length === 1, 'escribirlo bien sí llama, una sola vez', LLAMADAS.length);
  chk(LLAMADAS[0] && LLAMADAS[0].nombre === 'panelAccion'
      && LLAMADAS[0].datos.accion === 'borrarCuenta'
      && LLAMADAS[0].datos.uid === 'U2'
      && LLAMADAS[0].datos.confirma === 'ana',
      'con la acción, el uid y lo escrito', LLAMADAS[0]);

  /* ── 4. La cuenta a medio borrar se confirma con su uid ───────────── */
  await p.click('button[data-que="borrar"][data-uid="U3"]');
  await p.waitForTimeout(150);
  chk((await p.inputValue('#confirma-inp')) === '' &&
      (await p.getAttribute('#confirma-inp', 'placeholder')).includes('U3'),
      'una cuenta sin @usuario se confirma escribiendo su uid');
  await p.click('#confirma-no');

  /* ── 5. La marca ──────────────────────────────────────────────────── */
  LLAMADAS.length = 0;
  await p.click('button[data-que="marca"][data-uid="U2"]');
  await p.waitForTimeout(150);
  chk(await p.evaluate(() => document.getElementById('confirma-inp').hidden),
      'dar la marca pregunta, pero no hace escribir nada: se puede quitar');
  await p.click('#confirma-si');
  await p.waitForTimeout(400);
  chk(LLAMADAS.length === 1 && LLAMADAS[0].datos.accion === 'marcaAdmin'
      && LLAMADAS[0].datos.poner === true,
      'y pide ponerla, porque @ana no la tenía', LLAMADAS[0]);

  /* ── 6. Avisar a todos ────────────────────────────────────────────── */
  LLAMADAS.length = 0;
  await p.click('#aviso-btn');
  await p.waitForTimeout(150);
  chk(LLAMADAS.length === 0 &&
      (await p.textContent('#aviso-estado')).includes('las dos'),
      'sin título ni texto no manda nada');

  await p.fill('#aviso-titulo', 'Se cayó la app');
  await p.fill('#aviso-cuerpo', 'Volvemos en 10 minutos');
  await p.click('#aviso-btn');
  await p.waitForTimeout(150);
  chk(!(await p.evaluate(() => document.getElementById('confirma').hidden)),
      'con las dos cosas, pregunta antes');
  chk((await p.textContent('#confirma-txt')).includes('Se cayó la app'),
      'y enseña lo que les va a llegar');
  await p.click('#confirma-si');
  await p.waitForTimeout(400);
  chk(LLAMADAS.length === 1 && LLAMADAS[0].datos.accion === 'avisarATodos'
      && LLAMADAS[0].datos.titulo === 'Se cayó la app'
      && LLAMADAS[0].datos.cuerpo === 'Volvemos en 10 minutos',
      'y manda el título y el texto tal cual', LLAMADAS[0]);
  chk((await p.inputValue('#aviso-titulo')) === '',
      'y vacía las cajas, para no mandarlo dos veces de un doble clic');

  /* ── 7. Sin errores de JavaScript ─────────────────────────────────── */
  chk(errores.length === 0, 'y la página no soltó ningún error', errores);

  await b.close(); await sitio.cerrar();
  console.log(f ? `\n❌ ${f} fallo(s)` : '\n✅ el panel actúa, y pregunta antes');
  process.exit(f ? 1 : 0);
})();

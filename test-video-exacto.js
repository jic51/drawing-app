/* ¿El vídeo que se descarga sale cuadro a cuadro, sin un solo atasco?
 *
 * Esto es la prueba del problema que Jose reportó tres veces y que yo
 * «arreglé» dos veces sin resolverlo. Medido sobre vídeos suyos de verdad:
 *
 *   1er vídeo   un hueco de  687 ms   (reloj pegado al reloj de pared)
 *   2º  vídeo   un hueco de 3300 ms   (la firma se redibujaba por cuadro)
 *   3er vídeo   un hueco de 3566 ms   ← ya con los dos arreglos puestos
 *
 * El tercero demostró que grabar en tiempo real NO PUEDE salir perfecto:
 * el hueco no lo causaba nuestro código. Ahora el vídeo se codifica cuadro
 * a cuadro con `VideoEncoder` y las marcas de tiempo las ponemos nosotros.
 *
 * Esta prueba exporta un vídeo de verdad desde el navegador, lo guarda, y
 * lo mide con ffprobe. Comprueba cuatro cosas:
 *
 *   1. Que es un MP4 H.264 válido de 1080x1920 que ffprobe entiende
 *      —el MP4 lo escribe la app a mano, así que esto no es gratis—.
 *   2. Que NINGÚN hueco entre cuadros se sale de lo normal. Cero, no
 *      «pocos»: con marcas de tiempo calculadas, un atasco del navegador
 *      no puede llegar al archivo.
 *   3. Que están TODOS los cuadros que se pidieron.
 *   4. Que la duración es un número entero de ciclos del logo, para que el
 *      arcoíris no salte cuando la red social repite el vídeo (idea de
 *      Jose).
 *
 * Y para que la prueba pruebe algo, el punto 2 se comprueba contra un
 * atasco PROVOCADO: se bloquea el hilo 1,2 s en mitad de la exportación.
 * Con el motor viejo eso salía en el archivo; con este no puede.
 *
 * Ejecutar:  node test-video-exacto.js
 *
 * Necesita WebCodecs, que es Chromium. En WebKit la app cae al grabador de
 * siempre y esto se salta solo.
 */
const { chromium, webkit, firefox } = require('playwright');
const NAVEGADOR = { chromium, webkit, firefox }[process.env.NAVEGADOR || 'chromium'] || chromium;
const { servir, erroresDeLaApp } = require('./test-server');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

let f = 0;
const chk = (c, m, d) => { if (!c) f++; console.log((c ? '✅' : '❌') + ' ' + m + (d !== undefined ? '   ' + JSON.stringify(d) : '')); };

const FPS = 30;
const CICLO_MS = 2500;

function medir(archivo) {
  const meta = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=codec_name,width,height,nb_read_packets',
    '-count_packets', '-of', 'json', archivo], { encoding: 'utf8' });
  const pts = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'packet=pts_time', '-of', 'csv=p=0', archivo], { encoding: 'utf8' });
  const ts = pts.split('\n').map(l => parseFloat(l)).filter(x => !isNaN(x)).sort((a, b) => a - b);
  const huecos = [];
  for (let i = 1; i < ts.length; i++) huecos.push({ ms: (ts[i] - ts[i - 1]) * 1000, en: ts[i], cuadro: i + 1 });
  const orden = huecos.map(h => h.ms).sort((a, b) => a - b);
  const mediana = orden.length ? orden[Math.floor(orden.length / 2)] : 0;
  return { stream: JSON.parse(meta).streams[0], cuadros: ts.length, dur: ts.length ? ts[ts.length - 1] : 0, huecos, mediana };
}

(async () => {
  try { execFileSync('ffprobe', ['-version'], { stdio: 'ignore' }); }
  catch (e) { console.log('⏭️  sin ffprobe: no se puede medir el archivo'); process.exit(0); }

  const SITIO = await servir();
  const b = await NAVEGADOR.launch();
  const ctxb = await b.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  const p = await ctxb.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(SITIO.pagina('app/index.html'));
  await p.waitForTimeout(2800);

  const tieneWC = await p.evaluate(() => typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined');
  if (!tieneWC) {
    console.log('⏭️  este navegador no tiene WebCodecs: la app usa el grabador de siempre');
    await b.close(); await SITIO.cerrar(); process.exit(0);
  }

  /* ── Un dibujo de verdad, con un hueco largo en medio para que la
        compresión de pausas también entre en juego. ───────────────────── */
  await p.evaluate(() => {
    trazos = [];
    const t0 = Date.now() - 20000;
    trazos.push({ tipo: 'inicio', x: 20, y: 20, h: 'lapiz', sid: 1, t: t0,
                  origW: 400, origH: 700, fondo: '#12121a' });
    for (let i = 0; i < 300; i++) {
      const t = t0 + i * 20 + (i > 150 ? 6000 : 0);   /* pausa de 6 s a mitad */
      trazos.push({ tipo: 'seg', sid: 1, t,
        de: { x: 20 + i, y: 20 + (i % 60) }, a: { x: 21 + i, y: 21 + ((i + 1) % 60) },
        color: '#ff6600', gw: 6 });
    }
    if (typeof actualizarBotones === 'function') actualizarBotones();
  });

  /* Cuántos cuadros va a tener, según la propia app. Así la prueba no
     reimplementa el cálculo: le pregunta. */
  const plan = await p.evaluate(() => {
    const segs = trazos.filter(s => s.tipo === 'seg' && s.t !== undefined);
    const prep = prepararVideo(segs);
    return { cuadros: prep.cuadros, ciclos: prep.ciclos, fondo: prep.fondo,
             fase0: faseDeCuadro(prep, 0), faseFin: faseDeCuadro(prep, prep.cuadros) };
  });

  /* ── 1. El bucle del logo cierra exacto ─────────────────────────────── */
  chk(plan.fase0 === plan.faseFin,
      'la fase del arcoíris del último cuadro vuelve a la del primero',
      { fase0: plan.fase0, faseTrasElUltimo: plan.faseFin });
  chk(Number.isInteger(plan.ciclos) && plan.ciclos >= 1,
      'el vídeo dura un número ENTERO de ciclos del logo', { ciclos: plan.ciclos });
  const msCiclo = (plan.cuadros / plan.ciclos) * (1000 / FPS);
  chk(Math.abs(msCiclo - CICLO_MS) < 350,
      'el ciclo estirado sigue pareciendo 2,5 s', { ms: Math.round(msCiclo) });

  /* ── 2. El fondo es el del dibujo, no el tema de quien exporta ─────── */
  chk(plan.fondo === '#12121a',
      'el vídeo usa el fondo guardado en el dibujo, no el tema de la app', { fondo: plan.fondo });

  /* ── 3. Exportar de verdad, CON UN ATASCO PROVOCADO ─────────────────
     1,2 s de hilo bloqueado en mitad de la exportación. Es el fallo
     original: con el motor viejo esto aparecía en el archivo. */
  await p.evaluate(() => {
    window._atascoHecho = false;
    const orig = pintarCuadroVideo;
    window.pintarCuadroVideo = function (prep, i) {
      const r = orig(prep, i);
      if (i === Math.floor(prep.cuadros / 2) && !window._atascoHecho) {
        window._atascoHecho = true;
        const fin = Date.now() + 1200;
        while (Date.now() < fin) { /* hilo bloqueado a propósito */ }
      }
      return r;
    };
  });

  const esperaDescarga = p.waitForEvent('download', { timeout: 120000 });
  await p.evaluate(() => document.getElementById('vid-btn').click());
  const dl = await esperaDescarga;
  const destino = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ssvid-')), dl.suggestedFilename());
  await dl.saveAs(destino);

  chk(await p.evaluate(() => window._atascoHecho === true),
      'el atasco de 1,2 s se provocó de verdad durante la exportación');
  chk(/\.mp4$/.test(dl.suggestedFilename()),
      'el archivo sale con extensión .mp4', dl.suggestedFilename());

  /* ── 4. Medir el archivo ────────────────────────────────────────────── */
  const m = medir(destino);
  chk(m.stream && m.stream.codec_name === 'h264',
      'ffprobe lee el MP4 escrito a mano y ve H.264', m.stream && m.stream.codec_name);
  chk(m.stream && m.stream.width === 1080 && m.stream.height === 1920,
      'el vídeo es 1080x1920', m.stream && [m.stream.width, m.stream.height]);
  chk(m.cuadros === plan.cuadros,
      'están todos los cuadros que la app dijo que iba a haber',
      { enElArchivo: m.cuadros, planeados: plan.cuadros });

  const malos = m.huecos.filter(h => h.ms > m.mediana * 1.6 + 5);
  chk(m.mediana > 30 && m.mediana < 36,
      'el hueco entre cuadros es de 33 ms (30 cuadros/s exactos)', { ms: +m.mediana.toFixed(2) });
  chk(malos.length === 0,
      'NINGÚN atasco llegó al archivo, ni con el hilo bloqueado 1,2 s',
      malos.slice(0, 3).map(h => ({ cuadro: h.cuadro, en: +h.en.toFixed(2), ms: Math.round(h.ms) })));

  const durEsperada = plan.cuadros / FPS;
  chk(Math.abs(m.dur - (durEsperada - 1 / FPS)) < 0.05,
      'la duración es exactamente la calculada', { archivo: +m.dur.toFixed(3), esperada: +(durEsperada - 1 / FPS).toFixed(3) });

  /* ── 5. Y el archivo se reproduce de verdad: se descodifica entero ─── */
  let decodificados = 0;
  try {
    const out = execFileSync('ffmpeg', ['-v', 'error', '-i', destino, '-f', 'null', '-'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    decodificados = 1;
    chk(true, 'ffmpeg descodifica el vídeo entero sin un solo error');
  } catch (e) {
    chk(false, 'ffmpeg descodifica el vídeo entero sin un solo error',
        (e.stderr || '').toString().split('\n').slice(0, 3));
  }

  /* ── 6. Y lo lee el propio navegador ───────────────────────────────
     ffmpeg es muy tolerante; el demuxer de un navegador no. Esto mete el
     archivo en un <video> de verdad y comprueba que lo reconoce, sabe
     cuánto dura y puede ir a un punto concreto. Es lo más cerca que se
     puede estar aquí de «se abre en el visor de fotos del iPhone». */
  const b64 = fs.readFileSync(destino).toString('base64');
  const reproduce = await p.evaluate(async (datos) => {
    const bin = atob(datos);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u], { type: 'video/mp4' }));
    const v = document.createElement('video');
    v.muted = true; v.src = url;
    const fin = await new Promise(res => {
      const aca = setTimeout(() => res({ error: 'tardó demasiado' }), 15000);
      v.onerror = () => { clearTimeout(aca); res({ error: 'el navegador rechazó el archivo' }); };
      v.onloadedmetadata = () => {
        /* Ir al final y confirmar que llega: si las tablas del MP4
           estuvieran mal, buscar es lo primero que falla. */
        v.onseeked = () => { clearTimeout(aca); res({ dur: v.duration, w: v.videoWidth, h: v.videoHeight, en: v.currentTime }); };
        v.currentTime = Math.max(0, v.duration - 0.1);
      };
    });
    URL.revokeObjectURL(url);
    return fin;
  }, b64);

  chk(!reproduce.error && reproduce.w === 1080 && reproduce.h === 1920,
      'el navegador abre el MP4 y lo reconoce como 1080x1920', reproduce);
  chk(!reproduce.error && Math.abs(reproduce.dur - plan.cuadros / FPS) < 0.15,
      'el navegador lee la duración correcta del MP4',
      { leida: reproduce.dur, esperada: plan.cuadros / FPS });
  chk(!reproduce.error && reproduce.en > 0,
      'se puede saltar a un punto concreto del vídeo', { quedo: reproduce.en });

  const limpios = erroresDeLaApp(errs);
  chk(limpios.length === 0, 'sin errores en la consola', limpios.slice(0, 3));

  fs.rmSync(path.dirname(destino), { recursive: true, force: true });
  await b.close(); await SITIO.cerrar();
  console.log(f ? `\n${f} fallo(s)` : '\nTodo bien');
  process.exit(f ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

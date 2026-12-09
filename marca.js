/* EL LÁPIZ DE SKETCHSEND — el único sitio donde vive.
 *
 * Jose, con tres capturas al lado: «la app en mi teléfono, el email y la
 * landing, 3 lugares donde se ve el logo diferente, y eso que no tengo
 * imágenes del logo en iOS y en Safari, así que seguro hay por lo menos
 * una variante más. No podemos dejarlo así».
 *
 * Y la causa era simple: el logo se escribía «SketchSend ✏️» con el EMOJI
 * dentro del texto, en los cuatro sitios. Un emoji no lo dibuja la web: lo
 * dibuja el sistema. Android pone el suyo, Windows otro, iOS otro, y el
 * GIF del correo lleva el del servidor donde se generó. Cuatro lápices
 * para una sola marca, y ninguno elegido por nosotros.
 *
 * Ahora el lápiz es un trazado nuestro. El mismo en todas partes porque es
 * literalmente el mismo dato: estas tres líneas de `d`.
 *
 * CÓMO SE PINTA, Y POR QUÉ ASÍ:
 *
 *  - En HTML va como una CAJA CON MÁSCARA, no como un `<svg>` suelto. El
 *    arcoíris del logo es un degradado que se mueve con `background-clip:
 *    text`, y eso solo afecta al texto. Con una máscara, el lápiz lleva EL
 *    MISMO degradado y la MISMA animación, así que se mueve en sincronía
 *    sin repetir ni un color.
 *
 *  - En canvas (la firma de la imagen y del vídeo) va como `Path2D` con la
 *    misma cadena. No es una copia: es el mismo texto.
 *
 * Lo cargan la app, la landing y el generador del GIF del correo.
 */
(function (global) {
  'use strict';

  /* El lápiz en una caja de 24×24, apuntando abajo a la izquierda. Tres
     piezas: punta, cuerpo y goma. Los huecos entre ellas son a propósito:
     es lo que hace que se lea como un lápiz y no como una barra. */
  var LAPIZ = [
    'M3.1 20.9 4.5 16.6 7.4 19.5Z',
    'M5.5 15.6 15.9 5.2 18.8 8.1 8.4 18.5Z',
    'M16.8 4.3 18.2 2.9a1.95 1.95 0 0 1 2.9 2.9l-1.4 1.4Z'
  ];

  /* Los colores del arcoíris, en un solo sitio. Son los mismos que usa el
     texto del logo y los que firman el vídeo. */
  var COLORES = ['#ff0000','#ff7f00','#ffff00','#00ff00','#0000ff','#9400d3','#ff0000'];

  function svgDeMascara() {
    var d = LAPIZ.join(' ');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
         + '<path d="' + d + '" fill="%23000"/></svg>';
  }

  /* La CSS se inyecta desde aquí para que la app y la landing no tengan
     que llevar una copia cada una — que es justo el problema que esto
     viene a resolver. */
  function inyectarEstilo(doc) {
    if (!doc || doc.getElementById('ss-marca-css')) return;
    var mascara = "url('data:image/svg+xml;utf8," + svgDeMascara() + "')";
    /* UN SOLO BARRIDO PARA TODO EL LOGO.
       Jose: «los colores de la animación se mueven dentro de todo el logo
       como una sola», y «la que acabas de crear en el lápiz se sigue
       moviendo infinitamente» mientras la del nombre se congela a los 20 s.

       El nombre pinta el degradado sobre SU caja —que incluye al lápiz,
       porque el lápiz va dentro— y lo recorta a las letras. El lápiz no se
       puede recortar así, pero sí puede enseñar EL MISMO degradado a LA
       MISMA escala y en SU sitio: por eso lleva el ancho del logo entero
       (`--ss-logo-w`) y arranca desplazado por su propia posición dentro
       de él (`--ss-lapiz-x`). Las dos medidas las pone `sincronizar()`.

       Y se mueve lo mismo que el nombre: el degradado del nombre mide dos
       veces la caja y se desliza exactamente eso en cada vuelta, así que
       el lápiz hace el mismo recorrido. Misma duración y mismo arranque
       —los dos elementos existen desde que se carga la página—, así que
       van en fase. Al congelarse el nombre, se congela también. */
    var css =
      '.ss-lapiz{' +
        'display:inline-block;width:0.88em;height:0.88em;vertical-align:-0.08em;' +
        'margin-left:0.14em;flex-shrink:0;' +
        '--ss-logo-w:10em;--ss-lapiz-x:9em;' +
        'background-image:linear-gradient(90deg,' + COLORES.join(',') + ');' +
        /* `repeat-x` y no `no-repeat`: el degradado mide dos veces el logo
           y se desliza esa misma distancia, así que al final del ciclo la
           ventana del lápiz se sale por la derecha y se quedaba en blanco.
           Repitiéndolo no hay borde — el primer color y el último son el
           mismo rojo, así que la costura no se ve. */
        'background-repeat:repeat-x;' +
        'background-size:calc(var(--ss-logo-w) * 2) 100%;' +
        'background-position-x:calc(var(--ss-lapiz-x) * -1);' +
        'animation:ssLapiz 2.5s linear infinite;' +
        '-webkit-mask:' + mascara + ' no-repeat center/contain;' +
        'mask:' + mascara + ' no-repeat center/contain;' +
      '}' +
      '@keyframes ssLapiz{' +
        'from{background-position-x:calc(var(--ss-lapiz-x) * -1)}' +
        'to{background-position-x:calc((var(--ss-lapiz-x) + var(--ss-logo-w) * 2) * -1)}' +
      '}' +
      /* Si el navegador no sabe enmascarar, se ve un rectángulo de colores
         y eso es peor que nada: en ese caso no se enseña. */
      '@supports not ((-webkit-mask: url("")) or (mask: url(""))){.ss-lapiz{display:none}}';
    var s = doc.createElement('style');
    s.id = 'ss-marca-css';
    s.textContent = css;
    (doc.head || doc.documentElement).appendChild(s);
  }

  /* El mismo lápiz, dibujado en un canvas. `alto` es el alto en píxeles;
     `x`,`y` son la esquina de arriba a la izquierda. */
  function lapizEnCanvas(ctx, x, y, alto, relleno) {
    if (!ctx || typeof Path2D === 'undefined') return;
    var k = alto / 24;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.fillStyle = relleno;
    for (var i = 0; i < LAPIZ.length; i++) ctx.fill(new Path2D(LAPIZ[i]));
    ctx.restore();
  }

  /* Cada lápiz necesita saber cuánto mide su logo y dónde está él dentro.
     Se mide al cargar, al cambiar el tamaño y cuando lleguen las fuentes
     —Syne llega tarde y cambia el ancho del nombre—. */
  function sincronizar(raiz) {
    var doc = (raiz && raiz.ownerDocument) || document;
    var lapices = (raiz || doc).querySelectorAll ? (raiz || doc).querySelectorAll('.ss-lapiz') : [];
    for (var i = 0; i < lapices.length; i++) {
      var lap = lapices[i];
      var logo = lap.parentElement;
      if (!logo) continue;
      var rl = logo.getBoundingClientRect();
      var rp = lap.getBoundingClientRect();
      if (!rl.width) continue;
      lap.style.setProperty('--ss-logo-w', rl.width + 'px');
      lap.style.setProperty('--ss-lapiz-x', Math.max(0, rp.left - rl.left) + 'px');
    }
  }

  /* Congelar o soltar el barrido del lápiz, para acompañar al nombre. */
  function congelarLapices(raiz, congelar) {
    var doc = (raiz && raiz.ownerDocument) || document;
    var lapices = (raiz || doc).querySelectorAll('.ss-lapiz');
    for (var i = 0; i < lapices.length; i++) {
      var lap = lapices[i];
      if (congelar) {
        var pos = getComputedStyle(lap).backgroundPositionX;
        lap.style.backgroundPositionX = pos;
        lap.style.animation = 'none';
      } else {
        lap.style.animation = '';
        lap.style.backgroundPositionX = '';
      }
    }
  }

  global.SS = global.SS || {};
  global.SS.sincronizarLapices = sincronizar;
  global.SS.congelarLapices = congelarLapices;
  global.SS.LAPIZ = LAPIZ;
  global.SS.LAPIZ_COLORES = COLORES;
  global.SS.lapizEnCanvas = lapizEnCanvas;
  global.SS.inyectarMarca = inyectarEstilo;

  if (typeof document !== 'undefined') {
    inyectarEstilo(document);
    var arranca = function () { sincronizar(document); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca);
    else arranca();
    /* Syne llega tarde y cambia el ancho del nombre; sin esto el lápiz se
       quedaría midiendo el ancho de la fuente de reserva. */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(arranca).catch(function(){});
    global.addEventListener('resize', function () {
      clearTimeout(sincronizar._t);
      sincronizar._t = setTimeout(arranca, 180);
    });
    /* Y unas cuantas veces al principio, que es cuando el logo cambia de
       sitio (el splash, el vuelo al encabezado). */
    [300, 900, 2000, 3500].forEach(function (ms) { setTimeout(arranca, ms); });
  }
})(typeof self !== 'undefined' ? self : this);

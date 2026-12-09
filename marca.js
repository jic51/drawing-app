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
    var css =
      '.ss-lapiz{' +
        'display:inline-block;width:0.88em;height:0.88em;vertical-align:-0.08em;' +
        'margin-left:0.14em;flex-shrink:0;' +
        'background:linear-gradient(90deg,' + COLORES.join(',') + ');' +
        'background-size:200% auto;' +
        'animation:mover 2.5s linear infinite;' +
        '-webkit-mask:' + mascara + ' no-repeat center/contain;' +
        'mask:' + mascara + ' no-repeat center/contain;' +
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

  global.SS = global.SS || {};
  global.SS.LAPIZ = LAPIZ;
  global.SS.LAPIZ_COLORES = COLORES;
  global.SS.lapizEnCanvas = lapizEnCanvas;
  global.SS.inyectarMarca = inyectarEstilo;

  if (typeof document !== 'undefined') inyectarEstilo(document);
})(typeof self !== 'undefined' ? self : this);

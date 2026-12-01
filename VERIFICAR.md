# Todo lo que falta por verificar

> Lista completa de lo construido que **todavía no has confirmado tú**.
> Ordenada de lo que más duele si está roto a lo que menos.
>
> Lo que yo sí he verificado son 15 pruebas automáticas en Chromium y en
> WebKit. Eso no cubre: notificaciones reales, Firebase de verdad, iOS,
> ni nada que dependa de dos personas a la vez. De eso va esta lista.

---

## 🔴 Primero: tres cosas en las consolas

Sin esto, parte de lo de abajo no puede funcionar.

- [x] **Publicar las reglas nuevas.** ✅ Hecho el 2026-11-16. **Lo comprobé yo
      en vivo**, sin sesión, contra tu Firestore de verdad: `users`,
      `friendships`, `fcmTokens`, `landing_emails`, `_reports` y la lista de
      dibujos salen **denegados**; la galería, las opiniones y el contador
      siguen **abiertos**, que es lo que la landing necesita.
      También repasé una por una las escrituras de la app y encajan con las
      reglas nuevas (el contador escribe solo esos tres campos; marcar visto
      escribe solo `viewed` y `viewedAt`; las solicitudes nacen `pendiente`).
- [ ] **Desplegar las funciones otra vez.** Pasos para Windows en
      `DEPLOY-WINDOWS.md`, para el Mac en `DEPLOY.md`. Hay una nueva
      (`emparejarConCreador`) y sin ella las cuentas nuevas ya no te tendrán
      de amigo. **Esto es lo único que falta de esta sección.**
- [ ] **Poner tu uid en las reglas** (opcional). `_reports` tiene todavía
      `PON_AQUI_TU_UID`, así que la lista de denuncias de `admin.html` sale
      denegada. Ya no hace falta ir a buscarlo: abre `admin.html` y **la
      propia página te enseña tu uid listo para copiar**.
- [ ] **Comprobar a mano que no se rompió nada** (lo mío fue sin sesión; esto
      es con sesión): entra, manda un dibujo, agrega a alguien, acepta una
      solicitud. Si algo falla con "permission denied", mándame el mensaje
      exacto.

---

## 🔴 Amistades — lo más delicado, porque toca datos que ya existen

- [ ] **Tus amigos siguen ahí.** Ábrelo y cuéntalos. Deberían ser los mismos.
- [ ] **Eliminar a alguien le llega al otro sin recargar.** Dos cuentas
      abiertas a la vez: elimina en una y mira la otra. Debe desaparecer en
      segundos. *Esto era el fallo que encontraste.*
- [ ] **Al eliminar, el otro ya no puede enviarte.** Tras lo anterior, que
      no te aparezca en su carrusel.
- [ ] **Aceptar llega al momento**, y a quien pidió le sale el aviso
      *"@x aceptó tu solicitud 🎉"*.
- [ ] **Pedir amistad dos veces** dice *"ya le enviaste una solicitud"*, no
      *"ya son amigos"*.
- [ ] **Pedir amistad a quien YA es amigo** dice *"ya eres amigo de @x"*.
- [ ] **El popup de solicitud**: ✕ arriba a la derecha, foto y nombre con
      sitio de sobra, Aceptar y Ahora no abajo a lo ancho.
- [ ] **Cerrar con la ✕ la deja pendiente** (el círculo gris sigue ahí).
- [ ] **Tocar FUERA del popup también lo cierra**, y también la deja pendiente.
- [ ] **Rechazar la quita** y no vuelve a salir.
- [ ] **El círculo ⏳ de enviadas**: si pediste a dos personas, un solo
      círculo con un "2". Al tocarlo, la lista con botón Retirar.
- [ ] **Retirar una** la saca de la lista y del otro lado.

## 🔴 La etiqueta NEW

- [ ] **Una solicitud recibida** sale en gris, con NEW, y **la primera**.
- [ ] **Un amigo nuevo** sale con NEW (a color, no gris).
- [ ] **Tocar un amigo con NEW** le quita la etiqueta y no vuelve.
- [ ] **Una cuenta nueva** ve a `@jose` con NEW, sin ninguna ventana que
      interrumpa. *(Necesita las funciones desplegadas.)*
- [ ] El círculo de enviadas **no** lleva NEW rojo.

## 🔴 "Vieron tu dibujo" — nunca lo has visto funcionar

- [ ] Con dos cuentas: manda un dibujo, **ábrelo en la otra**, y a quien lo
      mandó le llega *"… vio tu dibujo 👀"*.
      ⚠️ **Quien ENVÍA también tiene que tener los avisos activados**, no
      solo quien recibe. Creo que ahí estuvo el fallo cuando lo probaste.

## 🟡 El aviso flotante al recibir

- [ ] Llega un dibujo → sale un aviso con la cara de quien lo manda.
- [ ] **Tocarlo abre la bandeja.**
- [ ] **Con la bandeja ya abierta NO sale el aviso** (la fila nueva se anima
      sola y sobra avisar dos veces).
- [ ] Al abrir la app **no** salen avisos de los dibujos que ya estaban.
- [ ] Nunca hay más de tres avisos apilados.

## 🟡 El punto de conectado

- [ ] **Verde** con otra cuenta abierta (aparece en menos de 5 minutos).
- [ ] **Ámbar** tras unos 10 minutos cerrada; no desaparece de golpe.
- [ ] Sale en el carrusel, en la bandeja y en Ajustes.
- [ ] **No tapa el ✓** al seleccionar a alguien para enviarle.
- [ ] En la bandeja **solo** sale si quien te escribió es amigo tuyo.

## 🔴 El vídeo — motor nuevo el 2026-12-01, esto es lo más importante que probar

El vídeo ya no se graba: se calcula cuadro a cuadro. Aquí lo medí y sale
perfecto incluso bloqueando el hilo 1,2 s a propósito, pero **eso fue en
Chromium de Linux**. En tu Mac y sobre todo en tu iPhone/iPad hace falta
confirmarlo tú.

- [ ] **Ningún parón.** Míralo entero: ni un solo momento congelado. Este es
      el que fallaba tres veces seguidas.
- [ ] **Se abre en el visor de fotos del iPhone** y en WhatsApp. El MP4 lo
      escribe la app a mano, así que esto es lo que más podría salir mal: si
      el archivo no abriera en algún sitio, **mándamelo y lo mido**.
- [ ] **El botón dice `.MP4`** y el archivo que baja es `.mp4`.
- [ ] **Súbelo a TikTok o a Reels y déjalo repetirse dos vueltas**: al
      volver al principio, los colores del logo deben **seguir**, no saltar.
- [ ] La barra de progreso **se mueve** mientras exporta, y puedes tocar la
      app sin estropear el vídeo.
- [ ] Un dibujo largo (más de un minuto) sale acortado, no entero.

## 🟡 El vídeo — lo de siempre

- [ ] Save → Video replay. Debe salir **vertical, 1080×1920**.
- [ ] **Sin franja oscura** abajo: el dibujo llega hasta el borde.
- [ ] Tu `@usuario` y el logo arriba a la izquierda, legibles.
- [ ] Los colores del logo **se mueven** a lo largo del vídeo.

## 🟡 El fondo del dibujo — nuevo el 2026-12-01

- [ ] Ponte la app en **oscuro**, dibuja algo, **borra un trozo** con el
      borrador, y cambia a **claro**. El dibujo debe quedarse con su fondo
      oscuro y el borrado **no** debe verse como una raya.
- [ ] Exporta ese dibujo en `.png` y en vídeo: los dos con fondo oscuro.
- [ ] Copia su enlace y ábrelo en otra ventana con la app en **claro**:
      debe verse igual que en tu pantalla, con fondo oscuro.
- [ ] **Limpia el lienzo** y empieza otro: ahora sí debe coger el tema que
      tengas puesto.

## 🟡 Cambiar de tema con un dibujo hecho — nuevo el 2026-12-01

- [ ] Dibuja algo y cambia dark/light. **El dibujo no debe desaparecer**
      ni un instante. Era lo que reportaste.

## 🟡 Ajustes

- [ ] **Tocar las letras** de Privacidad, Términos, Opinión y Sitio web abre
      cada una. No hace falta acertarle al botón.
- [ ] Opinión y Sitio web se ven **en color de acento**; las legales no.
- [ ] Idioma y Tema tienen **la misma forma** de botones.
- [ ] La versión va **pegada** a la palabra "Versión".
- [ ] **"Replay after sending" sin el bloque naranja** detrás del texto, y
      el interruptor se ve encendido/apagado de verdad.
- [ ] **Los amigos salen al instante** al abrir Ajustes, sin un momento en
      blanco.
- [ ] **Ya no está el botón de compartir** en el carrusel (sigue en Ajustes).

## 🟡 Las sugerencias sobre el lienzo

- [ ] El **reto** sale arriba, destacado, y se va al primer trazo.
- [ ] Una pausa corta **no** lo trae de vuelta.
- [ ] Tras ~75 s parado salen **ideas**, y cambian solas cada 12 s.
- [ ] Al cambiar, las letras **se tiñen con los colores del logo** y salen de
      derecha a izquierda.
- [ ] Ninguna palabra se parte a mitad entre dos líneas.
- [ ] Al limpiar el lienzo vuelve el reto.

## 🟡 La landing

- [ ] El carrusel **sigue girando** tras clicar el idioma, un botón, o
      cualquier sitio. *(Era el fallo que encontraste.)*
- [ ] **No da un salto** al llegar al último dibujo.
- [ ] **No da un brinco** cada vez que una tarjeta asoma por el lado.
- [ ] Al cambiar de idioma **nada se mueve de sitio** en vertical.
- [ ] El botón "Dibujar" de arriba sale **centrado**.
- [ ] El logo **no parpadea** al recargar.
- [ ] El vuelo del splash al hero es **continuo**, sin reinicio de color.
- [ ] Los dibujos llenan su tarjeta, **no salen como tiras estrechas**.

## 🟢 Rutas y dominio

- [ ] `sketch-send.com` abre la **landing**.
- [ ] `sketch-send.com/app` abre la **app**.
- [ ] Un enlace viejo `?view=…` llega al dibujo. *(Esto ya lo confirmaste.)*
- [ ] Desde la app instalada en el teléfono, el icono abre **la app**, no la
      landing.
- [ ] La vista previa al compartir un enlace muestra la imagen.

## 🟢 El moderador

- [ ] `sketch-send.com/admin.html` abre y **pinta** los dibujos pendientes.
- [ ] El botón de copiar ID funciona.
- [ ] Pegando el `refId` de una denuncia se ve ese dibujo.
- [ ] ⚠️ **Nunca lo has abierto**: yo no pude probarlo entero porque mi
      entorno bloquea Firebase.

## 🟢 iOS — solo tú puedes

- [ ] Avisos: borrar el icono de la pantalla de inicio, volver a añadirlo,
      abrir desde ahí, Ajustes → Avisos → Activar.
- [ ] Que llegue una notificación de verdad.
- [ ] Que el video se descargue y se abra (en iOS sale MP4, no webm).
- [ ] Que el login con Google no dé vueltas.

---

## Si algo falla

Dime **qué hiciste, qué esperabas y qué pasó**, y si hay un mensaje de
error, cópialo entero. Lo que menos ayuda es "no funciona": casi todo lo de
esta lista tiene tres o cuatro formas distintas de fallar.

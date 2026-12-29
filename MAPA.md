# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-29

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.665 líneas). Este índice es para no tener que
recorrerlo entero cada vez.

⚠️ **`app/index.html` es una copia de `app/sketchsendv14.html`.** Se edita
el segundo y se copia al primero. Las líneas de aquí valen para los dos.

---

## Lo que NO puede estar en dos sitios

La regla del proyecto (ver `ESTANDARES.md`): si algo tiene que verse igual
en dos sitios, **se comparte, no se copia**. Estas son las funciones que lo
garantizan. Antes de escribir algo parecido a una de estas, úsala.

| Función | Qué garantiza | Línea |
|---|---|---|
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6122 |
| `identidad` | De dónde sale ese nombre | 6103 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4004 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3186 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7489 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3128 |
| `comprimirGaps` | Acortar las pausas del replay | 8735 |
| `redibujar` | Limpiar + fondo + trazos | 4889 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8768 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6865 |
| `fallo` | Cómo se avisa de un error | 7411 |
| `daIgual` | Errores que de verdad dan igual | 6145 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3892 |
| `muxarMP4` | El MP4 escrito a mano | 8039 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8138 |

---

## Archivos compartidos

| Archivo | Qué lleva | Quién lo carga |
|---|---|---|
| `retos.js` | Las 60 preguntas y el corte del día | app · landing · funciones |
| `frase.js` | La animación letra a letra | app · landing |
| `marca.js` | El lápiz del logo y su barrido | app · landing · GIF del correo |

---

## Las zonas del archivo

| Línea | Zona |
|---|---|
| 103–254 | VARIABLES DE DISEÑO |
| 255–302 | TÍTULO RAINBOW ANIMADO |
| 303–325 | PANTALLA DE LOGIN |
| 326–359 | SISTEMA DE BOTONES ESTANDARIZADO |
| 360–767 | APP PRINCIPAL |
| 768–827 | LA BARRA DE DESCARGA |
| 828–841 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 842–1028 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1029–1073 | OVERLAY DE REPLAY — completamente limpio |
| 1074–1094 | TOOLBAR INFERIOR MÓVIL |
| 1095–1153 | RESPONSIVE MOBILE (< 768px) |
| 1154–1262 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1263–2211 | PANEL DE SETTINGS |
| 2212–2225 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2226–2254 | ALMACENAMIENTO SEGURO |
| 2255–3205 | SISTEMA I18N — inglés / español |
| 3206–3265 | RETO SEMANAL — el mismo para todo el mundo |
| 3266–3473 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3474–3539 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3540–3556 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3557–3846 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3847–4118 | R2 — DIBUJAR SIN CUENTA |
| 4119–4400 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4401–4536 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4537–4935 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4936–5123 | SUGERENCIAS SOBRE EL LIENZO |
| 5124–5152 | DENUNCIAR CONTENIDO |
| 5153–5193 | COMPARTIR UN ENLACE |
| 5194–5385 | CARRUSEL DE CONTACTOS |
| 5386–5419 | LAS AMISTADES, EN VIVO |
| 5420–5598 | QUÉ ES «NUEVO» — y por qué cambió |
| 5599–5666 | SOLICITUDES DE AMISTAD |
| 5667–5823 | LA PRIMERA VEZ |
| 5824–5974 | LA VENTANA AL ENTRAR |
| 5975–6066 | QUIÉN ESTÁ CONECTADO |
| 6067–6082 | LA CUENTA DEL CREADOR |
| 6083–6124 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6125–6333 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6334–6424 | ENVIAR → replay automático del propio dibujo |
| 6425–6517 | BLOQUEAR A ALGUIEN |
| 6518–6541 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6542–6723 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6724–6915 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6916–7304 | LA PESTAÑA DE ENVIADOS |
| 7305–7344 | MODO RESPUESTA |
| 7345–7346 | GUARDAR (PNG + VIDEO + SKS) |
| 7347–7358 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7359–7632 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7633–7762 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7763–7945 | VIDEO VERTICAL PARA COMPARTIR |
| 7946–8525 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8526–8559 | FORMATO .SKS — SketchSend Stroke Format |
| 8560–8610 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8611–8711 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8712–8895 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8896–8916 | UTILIDADES |
| 8917–9066 | AVISO FLOTANTE |
| 9067–9140 | TÍTULO VOLADOR — transición animada login → header |
| 9141–9150 | PANEL DE SETTINGS |
| 9151–9399 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9400–9407 | PERFIL DE UN AMIGO |
| 9408–10201 | BORRAR LA CUENTA |
| 10202–10206 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10207–10251 | applySeason(); |
| 10252–10294 | ERROR LOGGING — captura errores de dispositivos reales |
| 10295–10323 | SERVICE WORKER — registro con detección de actualización |
| 10324–10665 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8023 · `_unir` 8017 · `abrir` 7378
`abrirAgregarAmigo` 5243 · `abrirEnviadas` 5888 · `abrirInbox` 7178
`abrirLienzoInvitado` 3949 · `abrirOpinion` 8616 · `abrirPerfilAmigo` 9734
`abrirSettings` 9321 · `abrirSolicitud` 5922 · `abrirTramo` 4679
`aceptarSolicitud` 5648 · `activarNotificaciones` 3377 · `activate` 10014
`actualizarBadge` 6812 · `actualizarBotones` 4785 · `agregarAmigo` 5314
`ajustarReto` 5001 · `amistadesYaVistas` 5455 · `applyLang` 2787
`applySeason` 3255 · `applyTheme` 10074 · `arrancarPresencia` 6039
`arrancarRelojes` 6879 · `aspectoDe` 6566 · `aviso` 8926
`bloquear` 6449 · `borrarCuenta` 9587 · `buildCarousel` 6305
`buscarDestinatario` 3659 · `buscarUid` 3631 · `caducaDe` 6583
`cajaDeTrazos` 3100 · `cajaPrompt` 4961 · `cambiarFrase` 4975
`cambiarPestana` 7004 · `cargarAmigos` 5202 · `cargarBandeja` 6731
`cargarDiario` 10155 · `carruselVistoDesde` 5446 · `cerrar` 7421
`cerrarInbox` 7189 · `cerrarReplay` 8875 · `cerrarSettings` 9862
`cerrarVisor` 10599 · `checkLogin` 4103 · `clavePrimeraVez` 5695
`codecDelVideo` 8123 · `compartirDibujoRecibido` 7221 · `compartirEnlace` 5161
`comprimirGaps` 8735 · `contextoFirebase` 5381 · `coords` 4585
`copiarEnlaceDelDibujo` 7703 · `crearEnlacePublico` 7687 · `cuadro` 8419
`cuadro` 10524 · `daIgual` 6145 · `datosPrivados` 3593
`dentroDelLienzo` 4672 · `dentroDelLimiteDeEnvio` 6340 · `denunciar` 5130
`desbloquear` 6485 · `descargar` 7430 · `descargarDataURL` 7447
`descubrir` 72 · `despedirse` 9513 · `diaActual` 3227
`dibujar` 4705 · `dibujarFirma` 7489 · `doLogout` 4112
`empezarTrazo` 4568 · `encuadrar` 3128 · `enlaceInvitacion` 2994
`entrarModoRespuesta` 7310 · `enviarSketchFirestore` 6633 · `esAmistadNueva` 5468
`esc` 2773 · `esconderArranca` 5025 · `esCreador` 6078
`esDark` 3154 · `esIos` 3402 · `estaBloqueado` 6445
`estadoPresencia` 5993 · `estadoUsername` 3642 · `etiquetaDe` 6122
`fallo` 6149 · `fallo` 7411 · `faseDeCuadro` 8278
`fcmDisponible` 3400 · `filaPersona` 5848 · `finalizarLogin` 4025
`finPantalla` 10639 · `firmaDelDibujo` 7669 · `fondoCanvas` 3195
`fondoDelDibujo` 3186 · `formatoCuenta` 6865 · `formatoVideo` 7798
`genAvatar` 9052 · `generarShortCode` 3019 · `getBaseUrl` 3004
`getPrompts` 4959 · `getScaleTransform` 3088 · `grosor` 4610
`guardarBienvenida` 9177 · `guardarBorrador` 3892 · `guardarBorradorPronto` 3887
`guardarPrivado` 3606 · `hayCuenta` 3877 · `hayReto` 3225
`identidad` 6103 · `idiomaDelAparato` 2762 · `inclinacionDe` 4579
`iniciarDibujo` 4691 · `iniciarPromptsCanvas` 5086 · `iniciarReplay` 8807
`iniciarReplayInbox` 7244 · `iosSinInstalar` 3325 · `limiteAlcanzado` 4653
`limpiarCanvas` 5174 · `listo` 7401 · `loadQR` 10002
`logRemoteError` 10271 · `loop` 10475 · `manejarLoginGoogle` 4318
`marcarAmistadVista` 5459 · `marcarPresencia` 6031 · `marcarSenal` 4428
`marcarVisto` 6904 · `medirLienzoReplay` 8768 · `miniaturaDeTrazos` 6591
`mostrarApp` 3827 · `mostrarArranca` 5017 · `mostrarIdea` 5051
`mostrarLogin` 3513 · `mostrarPantallaUsername` 3734 · `mostrarPrimeraVez` 5706
`mostrarReto` 5031 · `mostrarVerificacion` 3524 · `muxarMP4` 8039
`normalizarUsername` 3552 · `ocultarPrompt` 5069 · `ocultarTodasLasPantallas` 3478
`openPopup` 4800 · `paisAproximado` 3011 · `pararDibujo` 4745
`pedirCuenta` 3929 · `perfilDe` 5475 · `pintarAmigosAjustes` 9266
`pintarBloqueados` 9216 · `pintarCajaBienvenida` 9161 · `pintarCarrusel` 6174
`pintarContadorEnviados` 6947 · `pintarCuadroVideo` 8284 · `pintarEnviados` 6954
`pintarFilaNotif` 3408 · `pintarFirmaVideo` 7935 · `pintarFrase` 4970
`pintarMiIdentidad` 4004 · `pintarMotivoCuenta` 3503 · `pintarReto` 3238
`pintarSenal` 4412 · `poner` 7391 · `ponerPunto` 6051
`posicionarVoladorEnLogin` 9074 · `preguntarPorQueSeVa` 9442 · `prepararFirmaVideo` 7900
`prepararVideo` 8138 · `puedeCompartirse` 7213 · `rechazarSolicitud` 5659
`rectRedondo` 7467 · `recuperarBorrador` 3903 · `redibujar` 4889
`redo` 4877 · `refPrivado` 3589 · `refrescarPuntos` 6009
`refrescarTokenPush` 3335 · `rehacerEscuchaAmistades` 5565 · `renderInbox` 7022
`reproducirLoop` 8827 · `resetPromptTimer` 5080 · `responder` 7273
`retoDelDia` 3228 · `safeUrl` 2780 · `salirModoRespuesta` 7327
`saneaTrazos` 6555 · `semanaActual` 3232 · `sesionLoBastanteReciente` 9567
`setupCanvas` 4462 · `showExpired` 10633 · `showPrivado` 10637
`sigueSiendoAmigo` 6512 · `solicitudesPendientes` 5615 · `ssAlert` 9042
`ssConfirm` 9032 · `ssModal` 8969 · `ssPrompt` 9037
`ssPromptLargo` 9046 · `syncDiarioToggle` 10147 · `syncReplayToggle` 10116
`t` 2770 · `textoReto` 3234 · `toast` 8898
`uidDeApodo` 3610 · `uidPorConsultaVieja` 3623 · `undo` 4862
`updateThumbSize` 4816 · `videoExacto` 8308 · `videoGrabado` 8394
`vigilarAmistades` 5489 · `vigilarBloqueados` 6315 · `vigilarEnviados` 6921
`vigilarSenal` 4444 · `vigilarUsername` 3695 · `volarAlHeader` 9079
`volverAlLienzo` 3942 · `waitFirebase` 10360 · `yaVioLaPrimeraVez` 5700

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 800 | Las 5 funciones de servidor |
| `firestore.rules` | 415 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 90 | `onDocumentCreated` |
| `contarEnvio` | 174 | `onDocumentCreated` |
| `notifySketchViewed` | 185 | `onDocumentUpdated` |
| `emparejarConCreador` | 271 | `onDocumentCreated` |
| `avisoDiario` | 419 | `onSchedule` |
| `correoBienvenida` | 716 | `onDocumentCreated` |

---

## Las pruebas

| Archivo | Qué cubre |
|---|---|
| `test-agregar-amigo.js` | La ventana de agregar amigo avisa MIENTRAS escribes? |
| `test-badge-nuevo.js` | Se ve ENTERA la etiqueta NEW del carrusel? |
| `test-bloqueo.js` | Bloquear, el dibujo de bienvenida, y la bandeja por días. |
| `test-canvas-ratio.js` | Prueba: la forma del lienzo.     REGLA NUEVA (2026-11-23). Antes era 9:16 clavado en todos |
| `test-carousel.js` | Prueba: el carrusel de la galería gira SIN FIN y sin saltos.     Antes, al llegar al últim |
| `test-contadores.js` | S8 — los contadores de la landing los escribe el servidor. |
| `test-detalles-jose.js` | Cuatro cosas que Jose encontró probando la app publicada, el 2026-12-03. |
| `test-domain.js` | Prueba: el dominio propio está puesto en todas partes y no queda ninguno    viejo colado. |
| `test-enviados.js` | La bandeja de salida, y la barra de descarga. |
| `test-friends.js` | Prueba: solicitudes de amistad y la ventana al entrar.     Lo que más importa aquí NO es q |
| `test-idioma-mezclado.js` | Hay texto del otro idioma en la interfaz? |
| `test-interfaz-jose.js` | Tres cosas que Jose encontró usando la app en su Samsung, el 2026-12-01. |
| `test-language-shift.js` | Prueba: la landing no se recoloca al cambiar de idioma.     Una misma frase no mide igual |
| `test-lapiz.js` | El lápiz: la presión manda de principio a fin del trazo. |
| `test-layout-shift.js` | Prueba: no hay saltos al cargar.     Cubre las tres causas que encontramos midiendo, no su |
| `test-logo-consistency.js` |  |
| `test-logo-vivo.js` | El logo de la landing se queda quieto al recargar? |
| `test-nombres.js` | Cómo llama la app a una persona? |
| `test-notice.js` | Prueba: el aviso flotante y el "vieron tu dibujo".     Lo que vigila, que es lo fácil de r |
| `test-notifications.js` | Prueba: el flujo de avisos, sobre todo en iOS.    Safari de iOS solo abre el diálogo de pe |
| `test-offline-notice.js` | Prueba: el aviso de "sin conexión".    - Con red no se ve NI ocupa espacio (ni una línea d |
| `test-pregunta-diaria.js` | La pregunta del día: el posicionamiento, convertido en prueba. |
| `test-pregunta-global.js` | Prueba: la pregunta del día es LA MISMA para todo el mundo.     El 2026-11-18 el reto pasó |
| `test-presence.js` | Prueba: el punto de conectado y el emparejado con el creador.     El punto tiene TRES esta |
| `test-primera-vez.js` | La primera vez, el NEW, y el enlace de invitación. |
| `test-privacidad-dibujos.js` | Entrega 3 — un dibujo que mandas a alguien es para esa persona. |
| `test-privados.js` | S1 + S3 — lo privado aparte, y el @usuario único de verdad. |
| `test-prompts.js` | Prueba: las sugerencias sobre el lienzo.     Son dos cosas distintas que antes se mezclaba |
| `test-replay-botones.js` | Los botones DENTRO del replay (R-a), y compartir un dibujo recibido. |
| `test-routing.js` | Prueba: las rutas del sitio.     La raíz es la landing y la app vive en /app/. Lo delicado |
| `test-seguridad.js` | Lo que entra de fuera, y lo que no puede costar dinero. |
| `test-sin-cuenta.js` | R2 — dibujar sin cuenta. |
| `test-tema.js` | El tema de la APP manda sobre el del sistema? |
| `test-video-exacto.js` | El vídeo que se descarga sale cuadro a cuadro, sin un solo atasco? |
| `test-video-fluidez.js` | El video sale entero y sin saltos? |
| `test-video.js` | Prueba: el video vertical para compartir.     Lo que vigila, que es justo lo que lo haría |
| `test-visor-enlace.js` | El enlace `?view=` — lo que Jose vio al abrir uno de verdad, el 2026-12-01. |

Se ejecutan todas con `./test-todo.sh` (Chromium y WebKit).

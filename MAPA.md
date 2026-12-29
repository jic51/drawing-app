# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-29

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.841 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6209 |
| `identidad` | De dónde sale ese nombre | 6190 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4091 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3273 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7645 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3215 |
| `comprimirGaps` | Acortar las pausas del replay | 8895 |
| `redibujar` | Limpiar + fondo + trazos | 4976 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8928 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6998 |
| `fallo` | Cómo se avisa de un error | 7567 |
| `daIgual` | Errores que de verdad dan igual | 6232 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3979 |
| `muxarMP4` | El MP4 escrito a mano | 8199 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8298 |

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
| 360–811 | APP PRINCIPAL |
| 812–871 | LA BARRA DE DESCARGA |
| 872–885 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 886–1072 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1073–1117 | OVERLAY DE REPLAY — completamente limpio |
| 1118–1138 | TOOLBAR INFERIOR MÓVIL |
| 1139–1197 | RESPONSIVE MOBILE (< 768px) |
| 1198–1306 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1307–2274 | PANEL DE SETTINGS |
| 2275–2288 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2289–2317 | ALMACENAMIENTO SEGURO |
| 2318–3292 | SISTEMA I18N — inglés / español |
| 3293–3352 | RETO SEMANAL — el mismo para todo el mundo |
| 3353–3560 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3561–3626 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3627–3643 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3644–3933 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3934–4205 | R2 — DIBUJAR SIN CUENTA |
| 4206–4487 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4488–4623 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4624–5022 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 5023–5210 | SUGERENCIAS SOBRE EL LIENZO |
| 5211–5239 | DENUNCIAR CONTENIDO |
| 5240–5280 | COMPARTIR UN ENLACE |
| 5281–5472 | CARRUSEL DE CONTACTOS |
| 5473–5506 | LAS AMISTADES, EN VIVO |
| 5507–5685 | QUÉ ES «NUEVO» — y por qué cambió |
| 5686–5753 | SOLICITUDES DE AMISTAD |
| 5754–5910 | LA PRIMERA VEZ |
| 5911–6061 | LA VENTANA AL ENTRAR |
| 6062–6153 | QUIÉN ESTÁ CONECTADO |
| 6154–6169 | LA CUENTA DEL CREADOR |
| 6170–6211 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6212–6420 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6421–6443 | ENVIAR → replay automático del propio dibujo |
| 6444–6554 | ENVIAR, Y ENVIAR EN PRIVADO |
| 6555–6647 | BLOQUEAR A ALGUIEN |
| 6648–6671 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6672–6856 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6857–7048 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 7049–7460 | LA PESTAÑA DE ENVIADOS |
| 7461–7500 | MODO RESPUESTA |
| 7501–7502 | GUARDAR (PNG + VIDEO + SKS) |
| 7503–7514 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7515–7788 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7789–7922 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7923–8105 | VIDEO VERTICAL PARA COMPARTIR |
| 8106–8685 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8686–8719 | FORMATO .SKS — SketchSend Stroke Format |
| 8720–8770 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8771–8871 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8872–9055 | MOTOR DE REPLAY EN TIEMPO REAL |
| 9056–9076 | UTILIDADES |
| 9077–9226 | AVISO FLOTANTE |
| 9227–9300 | TÍTULO VOLADOR — transición animada login → header |
| 9301–9310 | PANEL DE SETTINGS |
| 9311–9560 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9561–9568 | PERFIL DE UN AMIGO |
| 9569–10377 | BORRAR LA CUENTA |
| 10378–10382 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10383–10427 | applySeason(); |
| 10428–10470 | ERROR LOGGING — captura errores de dispositivos reales |
| 10471–10499 | SERVICE WORKER — registro con detección de actualización |
| 10500–10841 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8183 · `_unir` 8177 · `abrir` 7534
`abrirAgregarAmigo` 5330 · `abrirEnviadas` 5975 · `abrirInbox` 7334
`abrirLienzoInvitado` 4036 · `abrirOpinion` 8776 · `abrirPerfilAmigo` 9895
`abrirSettings` 9481 · `abrirSolicitud` 6009 · `abrirTramo` 4766
`aceptarSolicitud` 5735 · `activarNotificaciones` 3464 · `activate` 10175
`actualizarBadge` 6945 · `actualizarBotones` 4872 · `agregarAmigo` 5401
`ajustarReto` 5088 · `amistadesYaVistas` 5542 · `applyLang` 2868
`applySeason` 3342 · `applyTheme` 10235 · `arrancarPresencia` 6126
`arrancarRelojes` 7012 · `aspectoDe` 6696 · `aviso` 9086
`bloquear` 6579 · `borrarCuenta` 9748 · `buildCarousel` 6392
`buscarDestinatario` 3746 · `buscarUid` 3718 · `caducaDe` 6713
`cajaDeTrazos` 3187 · `cajaPrompt` 5048 · `cambiarFrase` 5062
`cambiarPestana` 7159 · `cargar` 10328 · `cargarAmigos` 5289
`cargarBandeja` 6864 · `carruselVistoDesde` 5533 · `cerrar` 7577
`cerrarInbox` 7345 · `cerrarMenuEnviar` 6458 · `cerrarReplay` 9035
`cerrarSettings` 10023 · `cerrarVisor` 10775 · `checkLogin` 4190
`clavePrimeraVez` 5782 · `codecDelVideo` 8283 · `compartirDibujoRecibido` 7377
`compartirEnlace` 5248 · `comprimirGaps` 8895 · `contextoFirebase` 5468
`coords` 4672 · `copiarEnlaceDelDibujo` 7863 · `crearEnlacePublico` 7843
`cuadro` 8579 · `cuadro` 10700 · `daIgual` 6232
`datosPrivados` 3680 · `dentroDelLienzo` 4759 · `dentroDelLimiteDeEnvio` 6427
`denunciar` 5217 · `desbloquear` 6615 · `descargar` 7586
`descargarDataURL` 7603 · `descubrir` 72 · `despedirse` 9674
`diaActual` 3314 · `dibujar` 4792 · `dibujarFirma` 7645
`doLogout` 4199 · `empezarTrazo` 4655 · `encuadrar` 3215
`enlaceInvitacion` 3081 · `entrarModoRespuesta` 7466 · `enviar` 6485
`enviarSketchFirestore` 6763 · `esAmistadNueva` 5555 · `esc` 2854
`esconderArranca` 5112 · `esCreador` 6165 · `esDark` 3241
`esIos` 3489 · `estaBloqueado` 6575 · `estadoPresencia` 6080
`estadoUsername` 3729 · `etiquetaDe` 6209 · `fallo` 6236
`fallo` 7567 · `faseDeCuadro` 8438 · `fcmDisponible` 3487
`filaPersona` 5935 · `finalizarLogin` 4112 · `finPantalla` 10815
`firmaDelDibujo` 7825 · `fondoCanvas` 3282 · `fondoDelDibujo` 3273
`formatoCuenta` 6998 · `formatoVideo` 7958 · `genAvatar` 9212
`generarShortCode` 3106 · `getBaseUrl` 3091 · `getPrompts` 5046
`getScaleTransform` 3175 · `grosor` 4697 · `guardarBienvenida` 9337
`guardarBorrador` 3979 · `guardarBorradorPronto` 3974 · `guardarPrivado` 3693
`hayCuenta` 3964 · `hayReto` 3312 · `identidad` 6190
`idiomaDelAparato` 2843 · `inclinacionDe` 4666 · `iniciarDibujo` 4778
`iniciarPromptsCanvas` 5173 · `iniciarReplay` 8967 · `iniciarReplayInbox` 7400
`interruptorAjuste` 10314 · `iosSinInstalar` 3412 · `limiteAlcanzado` 4740
`limpiarCanvas` 5261 · `listo` 7557 · `loadQR` 10163
`logRemoteError` 10447 · `loop` 10651 · `manejarLoginGoogle` 4405
`marcarAmistadVista` 5546 · `marcarPresencia` 6118 · `marcarSenal` 4515
`marcarVisto` 7037 · `medirLienzoReplay` 8928 · `miniaturaDeTrazos` 6721
`mostrarApp` 3914 · `mostrarArranca` 5104 · `mostrarIdea` 5138
`mostrarLogin` 3600 · `mostrarPantallaUsername` 3821 · `mostrarPrimeraVez` 5793
`mostrarReto` 5118 · `mostrarVerificacion` 3611 · `muxarMP4` 8199
`normalizarUsername` 3639 · `ocultarPrompt` 5156 · `ocultarTodasLasPantallas` 3565
`openPopup` 4887 · `paisAproximado` 3098 · `pararDibujo` 4832
`pedirCuenta` 4016 · `perfilDe` 5562 · `pintar` 10320
`pintarAmigosAjustes` 9426 · `pintarBloqueados` 9376 · `pintarCajaBienvenida` 9321
`pintarCarrusel` 6261 · `pintarContadorEnviados` 7082 · `pintarCuadroVideo` 8444
`pintarEnviados` 7102 · `pintarFilaNotif` 3495 · `pintarFirmaVideo` 8095
`pintarFrase` 5057 · `pintarMiIdentidad` 4091 · `pintarMotivoCuenta` 3590
`pintarReto` 3325 · `pintarSenal` 4499 · `poner` 7547
`ponerPunto` 6138 · `posicionarVoladorEnLogin` 9234 · `preguntarPorQueSeVa` 9603
`prepararFirmaVideo` 8060 · `prepararVideo` 8298 · `puedeCompartirse` 7369
`rechazarSolicitud` 5746 · `rectRedondo` 7623 · `recuperarBorrador` 3990
`redibujar` 4976 · `redo` 4964 · `refPrivado` 3676
`refrescarPuntos` 6096 · `refrescarTokenPush` 3422 · `rehacerEscuchaAmistades` 5652
`renderInbox` 7177 · `reproducirLoop` 8987 · `resetPromptTimer` 5167
`responder` 7429 · `retoDelDia` 3315 · `safeUrl` 2861
`salirModoRespuesta` 7483 · `saneaTrazos` 6685 · `selloPrivado` 7093
`semanaActual` 3319 · `sesionLoBastanteReciente` 9728 · `setupCanvas` 4549
`showExpired` 10809 · `showPrivado` 10813 · `sigueSiendoAmigo` 6642
`solicitudesPendientes` 5702 · `ssAlert` 9202 · `ssConfirm` 9192
`ssModal` 9129 · `ssPrompt` 9197 · `ssPromptLargo` 9206
`syncReplayToggle` 10277 · `t` 2851 · `textoReto` 3321
`toast` 9058 · `uidDeApodo` 3697 · `uidPorConsultaVieja` 3710
`undo` 4949 · `updateThumbSize` 4903 · `videoExacto` 8468
`videoGrabado` 8554 · `vigilarAmistades` 5576 · `vigilarBloqueados` 6402
`vigilarEnviados` 7054 · `vigilarSenal` 4531 · `vigilarUsername` 3782
`volarAlHeader` 9239 · `volverAlLienzo` 4029 · `waitFirebase` 10536
`yaVioLaPrimeraVez` 5787

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 864 | Las 5 funciones de servidor |
| `firestore.rules` | 415 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 90 | `onDocumentCreated` |
| `contarEnvio` | 174 | `onDocumentCreated` |
| `avisarCompartido` | 202 | `onDocumentCreated` |
| `notifySketchViewed` | 249 | `onDocumentUpdated` |
| `emparejarConCreador` | 335 | `onDocumentCreated` |
| `avisoDiario` | 483 | `onSchedule` |
| `correoBienvenida` | 780 | `onDocumentCreated` |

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

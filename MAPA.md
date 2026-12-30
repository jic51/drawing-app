# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-30

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
11.021 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6309 |
| `identidad` | De dónde sale ese nombre | 6290 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4160 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3341 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7801 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3283 |
| `comprimirGaps` | Acortar las pausas del replay | 9051 |
| `redibujar` | Limpiar + fondo + trazos | 5076 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 9084 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 7118 |
| `fallo` | Cómo se avisa de un error | 7723 |
| `daIgual` | Errores que de verdad dan igual | 6332 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 4048 |
| `muxarMP4` | El MP4 escrito a mano | 8355 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8454 |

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
| 360–845 | APP PRINCIPAL |
| 846–905 | LA BARRA DE DESCARGA |
| 906–919 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 920–1106 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1107–1157 | OVERLAY DE REPLAY — completamente limpio |
| 1158–1178 | TOOLBAR INFERIOR MÓVIL |
| 1179–1237 | RESPONSIVE MOBILE (< 768px) |
| 1238–1346 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1347–2332 | PANEL DE SETTINGS |
| 2333–2346 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2347–2375 | ALMACENAMIENTO SEGURO |
| 2376–3360 | SISTEMA I18N — inglés / español |
| 3361–3420 | RETO SEMANAL — el mismo para todo el mundo |
| 3421–3628 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3629–3694 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3695–3711 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3712–4002 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 4003–4274 | R2 — DIBUJAR SIN CUENTA |
| 4275–4571 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4572–4723 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4724–5122 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 5123–5310 | SUGERENCIAS SOBRE EL LIENZO |
| 5311–5339 | DENUNCIAR CONTENIDO |
| 5340–5380 | COMPARTIR UN ENLACE |
| 5381–5572 | CARRUSEL DE CONTACTOS |
| 5573–5606 | LAS AMISTADES, EN VIVO |
| 5607–5785 | QUÉ ES «NUEVO» — y por qué cambió |
| 5786–5853 | SOLICITUDES DE AMISTAD |
| 5854–6010 | LA PRIMERA VEZ |
| 6011–6161 | LA VENTANA AL ENTRAR |
| 6162–6253 | QUIÉN ESTÁ CONECTADO |
| 6254–6269 | LA CUENTA DEL CREADOR |
| 6270–6311 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6312–6520 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6521–6543 | ENVIAR → replay automático del propio dibujo |
| 6544–6674 | ENVIAR, Y ENVIAR EN PRIVADO |
| 6675–6767 | BLOQUEAR A ALGUIEN |
| 6768–6791 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6792–6976 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6977–7168 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 7169–7616 | LA PESTAÑA DE ENVIADOS |
| 7617–7656 | MODO RESPUESTA |
| 7657–7658 | GUARDAR (PNG + VIDEO + SKS) |
| 7659–7670 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7671–7944 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7945–8078 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 8079–8261 | VIDEO VERTICAL PARA COMPARTIR |
| 8262–8841 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8842–8875 | FORMATO .SKS — SketchSend Stroke Format |
| 8876–8926 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8927–9027 | OPINIÓN DEL USUARIO → landing_testimonials |
| 9028–9211 | MOTOR DE REPLAY EN TIEMPO REAL |
| 9212–9232 | UTILIDADES |
| 9233–9382 | AVISO FLOTANTE |
| 9383–9456 | TÍTULO VOLADOR — transición animada login → header |
| 9457–9466 | PANEL DE SETTINGS |
| 9467–9740 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9741–9748 | PERFIL DE UN AMIGO |
| 9749–10557 | BORRAR LA CUENTA |
| 10558–10562 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10563–10607 | applySeason(); |
| 10608–10650 | ERROR LOGGING — captura errores de dispositivos reales |
| 10651–10679 | SERVICE WORKER — registro con detección de actualización |
| 10680–11021 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8339 · `_unir` 8333 · `abrir` 7690
`abrirAgregarAmigo` 5430 · `abrirEnviadas` 6075 · `abrirInbox` 7454
`abrirLienzoInvitado` 4105 · `abrirOpinion` 8932 · `abrirPerfilAmigo` 10075
`abrirSettings` 9660 · `abrirSolicitud` 6109 · `abrirTramo` 4866
`aceptarSolicitud` 5835 · `activarNotificaciones` 3532 · `activate` 10355
`actualizarBadge` 7065 · `actualizarBotones` 4972 · `agregarAmigo` 5501
`ajustarReto` 5188 · `amistadesYaVistas` 5642 · `applyLang` 2934
`applySeason` 3410 · `applyTheme` 10415 · `arrancarPresencia` 6226
`arrancarRelojes` 7132 · `aspectoDe` 6816 · `aviso` 9242
`bloquear` 6699 · `borrarCuenta` 9928 · `buildCarousel` 6492
`buscarDestinatario` 3814 · `buscarUid` 3786 · `caducaDe` 6833
`cajaDeTrazos` 3255 · `cajaPrompt` 5148 · `cambiarFrase` 5162
`cambiarPestana` 7279 · `cargar` 10508 · `cargarAmigos` 5389
`cargarBandeja` 6984 · `carruselVistoDesde` 5633 · `cerrar` 7733
`cerrarInbox` 7465 · `cerrarMenuEnviar` 6558 · `cerrarReplay` 9191
`cerrarSettings` 10203 · `cerrarVisor` 10955 · `checkLogin` 4259
`clavePrimeraVez` 5882 · `codecDelVideo` 8439 · `compartirDibujoRecibido` 7497
`compartirEnlace` 5348 · `comprimirGaps` 9051 · `contextoFirebase` 5568
`coords` 4772 · `copiarEnlaceDelDibujo` 8019 · `crearEnlacePublico` 7999
`cuadro` 8735 · `cuadro` 10880 · `daIgual` 6332
`datosPrivados` 3748 · `dentroDelLienzo` 4859 · `dentroDelLimiteDeEnvio` 6527
`denunciar` 5317 · `desbloquear` 6735 · `descargar` 7742
`descargarDataURL` 7759 · `descubrir` 72 · `despedirse` 9854
`diaActual` 3382 · `dibujar` 4892 · `dibujarFirma` 7801
`doLogout` 4268 · `empezarTrazo` 4755 · `encuadrar` 3283
`enlaceInvitacion` 3149 · `entrarModoRespuesta` 7622 · `enviar` 6605
`enviarSketchFirestore` 6883 · `esAmistadNueva` 5655 · `esc` 2920
`esconderArranca` 5212 · `esCreador` 6265 · `esDark` 3309
`esIos` 3557 · `estaBloqueado` 6695 · `estadoPresencia` 6180
`estadoUsername` 3797 · `etiquetaDe` 6309 · `fallo` 6336
`fallo` 7723 · `faseDeCuadro` 8594 · `fcmDisponible` 3555
`filaPersona` 6035 · `finalizarLogin` 4181 · `finPantalla` 10995
`firmaDelDibujo` 7981 · `fondoCanvas` 3350 · `fondoDelDibujo` 3341
`formatoCuenta` 7118 · `formatoVideo` 8114 · `genAvatar` 9368
`generarShortCode` 3174 · `getBaseUrl` 3159 · `getPrompts` 5146
`getScaleTransform` 3243 · `grosor` 4797 · `guardarBienvenida` 9493
`guardarBorrador` 4048 · `guardarBorradorPronto` 4043 · `guardarPrivado` 3761
`hayCuenta` 4033 · `hayReto` 3380 · `identidad` 6290
`idiomaDelAparato` 2909 · `inclinacionDe` 4766 · `iniciarDibujo` 4878
`iniciarPromptsCanvas` 5273 · `iniciarReplay` 9123 · `iniciarReplayInbox` 7520
`interruptorAjuste` 10494 · `iosSinInstalar` 3480 · `limiteAlcanzado` 4840
`limpiarCanvas` 5361 · `listo` 7713 · `loadQR` 10343
`logRemoteError` 10627 · `loop` 10831 · `manejarLoginGoogle` 4489
`marcarAdmin` 9648 · `marcarAmistadVista` 5646 · `marcarPresencia` 6218
`marcarSenal` 4599 · `marcarVisto` 7157 · `medirLienzoReplay` 9084
`miniaturaDeTrazos` 6841 · `mostrarApp` 3983 · `mostrarArranca` 5204
`mostrarIdea` 5238 · `mostrarLogin` 3668 · `mostrarPantallaUsername` 3889
`mostrarPrimeraVez` 5893 · `mostrarReto` 5218 · `mostrarVerificacion` 3679
`muxarMP4` 8355 · `normalizarUsername` 3707 · `ocultarPrompt` 5256
`ocultarTodasLasPantallas` 3633 · `openPopup` 4987 · `paisAproximado` 3166
`pararDibujo` 4932 · `pedirCuenta` 4085 · `perfilDe` 5662
`pintar` 10500 · `pintarAmigosAjustes` 9582 · `pintarBloqueados` 9532
`pintarCajaBienvenida` 9477 · `pintarCarrusel` 6361 · `pintarContadorEnviados` 7202
`pintarCuadroVideo` 8600 · `pintarEnviados` 7222 · `pintarFilaNotif` 3563
`pintarFirmaVideo` 8251 · `pintarFrase` 5157 · `pintarMiIdentidad` 4160
`pintarMotivoCuenta` 3658 · `pintarReto` 3393 · `pintarSenal` 4583
`poner` 7703 · `ponerPunto` 6238 · `posicionarVoladorEnLogin` 9390
`preguntarPorQueSeVa` 9783 · `prepararFirmaVideo` 8216 · `prepararVideo` 8454
`puedeCompartirse` 7489 · `rechazarSolicitud` 5846 · `rectRedondo` 7779
`recuperarBorrador` 4059 · `redibujar` 5076 · `redo` 5064
`refPrivado` 3744 · `refrescarPuntos` 6196 · `refrescarTokenPush` 3490
`rehacerEscuchaAmistades` 5752 · `renderInbox` 7297 · `repetirReplay` 7601
`reproducirLoop` 9143 · `resetPromptTimer` 5267 · `responder` 7561
`retoDelDia` 3383 · `safeUrl` 2927 · `salirModoRespuesta` 7639
`saneaTrazos` 6805 · `selloPrivado` 7213 · `semanaActual` 3387
`sesionLoBastanteReciente` 9908 · `setupCanvas` 4633 · `showExpired` 10989
`showPrivado` 10993 · `sigueSiendoAmigo` 6762 · `solicitudesPendientes` 5802
`ssAlert` 9358 · `ssConfirm` 9348 · `ssModal` 9285
`ssPrompt` 9353 · `ssPromptLargo` 9362 · `syncReplayToggle` 10457
`t` 2917 · `textoReto` 3389 · `toast` 9214
`uidDeApodo` 3765 · `uidPorConsultaVieja` 3778 · `undo` 5049
`updateThumbSize` 5003 · `videoExacto` 8624 · `videoGrabado` 8710
`vigilarAmistades` 5676 · `vigilarBloqueados` 6502 · `vigilarEnviados` 7174
`vigilarSenal` 4615 · `vigilarUsername` 3850 · `volarAlHeader` 9395
`volverAlLienzo` 4098 · `waitFirebase` 10716 · `yaVioLaPrimeraVez` 5887

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2160 | La landing |
| `functions/index.js` | 1237 | Las 9 funciones de servidor |
| `firestore.rules` | 447 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 91 | `onDocumentCreated` |
| `contarEnvio` | 175 | `onDocumentCreated` |
| `avisarCompartido` | 203 | `onDocumentCreated` |
| `notifySketchViewed` | 250 | `onDocumentUpdated` |
| `emparejarConCreador` | 336 | `onDocumentCreated` |
| `avisoDiario` | 543 | `onSchedule` |
| `panelAdmin` | 637 | `onCall` |
| `panelAccion` | 770 | `onCall` |
| `correoBienvenida` | 1153 | `onDocumentCreated` |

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
| `test-panel-acciones.js` | El panel que ACTÚA. |
| `test-panel.js` | El panel de administración. |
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

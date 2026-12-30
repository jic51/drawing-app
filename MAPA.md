# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-30

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.880 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6248 |
| `identidad` | De dónde sale ese nombre | 6229 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4099 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3280 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7684 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3222 |
| `comprimirGaps` | Acortar las pausas del replay | 8934 |
| `redibujar` | Limpiar + fondo + trazos | 5015 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8967 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 7037 |
| `fallo` | Cómo se avisa de un error | 7606 |
| `daIgual` | Errores que de verdad dan igual | 6271 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3987 |
| `muxarMP4` | El MP4 escrito a mano | 8238 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8337 |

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
| 360–816 | APP PRINCIPAL |
| 817–876 | LA BARRA DE DESCARGA |
| 877–890 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 891–1077 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1078–1122 | OVERLAY DE REPLAY — completamente limpio |
| 1123–1143 | TOOLBAR INFERIOR MÓVIL |
| 1144–1202 | RESPONSIVE MOBILE (< 768px) |
| 1203–1311 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1312–2281 | PANEL DE SETTINGS |
| 2282–2295 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2296–2324 | ALMACENAMIENTO SEGURO |
| 2325–3299 | SISTEMA I18N — inglés / español |
| 3300–3359 | RETO SEMANAL — el mismo para todo el mundo |
| 3360–3567 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3568–3633 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3634–3650 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3651–3941 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3942–4213 | R2 — DIBUJAR SIN CUENTA |
| 4214–4510 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4511–4662 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4663–5061 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 5062–5249 | SUGERENCIAS SOBRE EL LIENZO |
| 5250–5278 | DENUNCIAR CONTENIDO |
| 5279–5319 | COMPARTIR UN ENLACE |
| 5320–5511 | CARRUSEL DE CONTACTOS |
| 5512–5545 | LAS AMISTADES, EN VIVO |
| 5546–5724 | QUÉ ES «NUEVO» — y por qué cambió |
| 5725–5792 | SOLICITUDES DE AMISTAD |
| 5793–5949 | LA PRIMERA VEZ |
| 5950–6100 | LA VENTANA AL ENTRAR |
| 6101–6192 | QUIÉN ESTÁ CONECTADO |
| 6193–6208 | LA CUENTA DEL CREADOR |
| 6209–6250 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6251–6459 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6460–6482 | ENVIAR → replay automático del propio dibujo |
| 6483–6593 | ENVIAR, Y ENVIAR EN PRIVADO |
| 6594–6686 | BLOQUEAR A ALGUIEN |
| 6687–6710 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6711–6895 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6896–7087 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 7088–7499 | LA PESTAÑA DE ENVIADOS |
| 7500–7539 | MODO RESPUESTA |
| 7540–7541 | GUARDAR (PNG + VIDEO + SKS) |
| 7542–7553 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7554–7827 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7828–7961 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7962–8144 | VIDEO VERTICAL PARA COMPARTIR |
| 8145–8724 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8725–8758 | FORMATO .SKS — SketchSend Stroke Format |
| 8759–8809 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8810–8910 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8911–9094 | MOTOR DE REPLAY EN TIEMPO REAL |
| 9095–9115 | UTILIDADES |
| 9116–9265 | AVISO FLOTANTE |
| 9266–9339 | TÍTULO VOLADOR — transición animada login → header |
| 9340–9349 | PANEL DE SETTINGS |
| 9350–9599 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9600–9607 | PERFIL DE UN AMIGO |
| 9608–10416 | BORRAR LA CUENTA |
| 10417–10421 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10422–10466 | applySeason(); |
| 10467–10509 | ERROR LOGGING — captura errores de dispositivos reales |
| 10510–10538 | SERVICE WORKER — registro con detección de actualización |
| 10539–10880 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8222 · `_unir` 8216 · `abrir` 7573
`abrirAgregarAmigo` 5369 · `abrirEnviadas` 6014 · `abrirInbox` 7373
`abrirLienzoInvitado` 4044 · `abrirOpinion` 8815 · `abrirPerfilAmigo` 9934
`abrirSettings` 9520 · `abrirSolicitud` 6048 · `abrirTramo` 4805
`aceptarSolicitud` 5774 · `activarNotificaciones` 3471 · `activate` 10214
`actualizarBadge` 6984 · `actualizarBotones` 4911 · `agregarAmigo` 5440
`ajustarReto` 5127 · `amistadesYaVistas` 5581 · `applyLang` 2875
`applySeason` 3349 · `applyTheme` 10274 · `arrancarPresencia` 6165
`arrancarRelojes` 7051 · `aspectoDe` 6735 · `aviso` 9125
`bloquear` 6618 · `borrarCuenta` 9787 · `buildCarousel` 6431
`buscarDestinatario` 3753 · `buscarUid` 3725 · `caducaDe` 6752
`cajaDeTrazos` 3194 · `cajaPrompt` 5087 · `cambiarFrase` 5101
`cambiarPestana` 7198 · `cargar` 10367 · `cargarAmigos` 5328
`cargarBandeja` 6903 · `carruselVistoDesde` 5572 · `cerrar` 7616
`cerrarInbox` 7384 · `cerrarMenuEnviar` 6497 · `cerrarReplay` 9074
`cerrarSettings` 10062 · `cerrarVisor` 10814 · `checkLogin` 4198
`clavePrimeraVez` 5821 · `codecDelVideo` 8322 · `compartirDibujoRecibido` 7416
`compartirEnlace` 5287 · `comprimirGaps` 8934 · `contextoFirebase` 5507
`coords` 4711 · `copiarEnlaceDelDibujo` 7902 · `crearEnlacePublico` 7882
`cuadro` 8618 · `cuadro` 10739 · `daIgual` 6271
`datosPrivados` 3687 · `dentroDelLienzo` 4798 · `dentroDelLimiteDeEnvio` 6466
`denunciar` 5256 · `desbloquear` 6654 · `descargar` 7625
`descargarDataURL` 7642 · `descubrir` 72 · `despedirse` 9713
`diaActual` 3321 · `dibujar` 4831 · `dibujarFirma` 7684
`doLogout` 4207 · `empezarTrazo` 4694 · `encuadrar` 3222
`enlaceInvitacion` 3088 · `entrarModoRespuesta` 7505 · `enviar` 6524
`enviarSketchFirestore` 6802 · `esAmistadNueva` 5594 · `esc` 2861
`esconderArranca` 5151 · `esCreador` 6204 · `esDark` 3248
`esIos` 3496 · `estaBloqueado` 6614 · `estadoPresencia` 6119
`estadoUsername` 3736 · `etiquetaDe` 6248 · `fallo` 6275
`fallo` 7606 · `faseDeCuadro` 8477 · `fcmDisponible` 3494
`filaPersona` 5974 · `finalizarLogin` 4120 · `finPantalla` 10854
`firmaDelDibujo` 7864 · `fondoCanvas` 3289 · `fondoDelDibujo` 3280
`formatoCuenta` 7037 · `formatoVideo` 7997 · `genAvatar` 9251
`generarShortCode` 3113 · `getBaseUrl` 3098 · `getPrompts` 5085
`getScaleTransform` 3182 · `grosor` 4736 · `guardarBienvenida` 9376
`guardarBorrador` 3987 · `guardarBorradorPronto` 3982 · `guardarPrivado` 3700
`hayCuenta` 3972 · `hayReto` 3319 · `identidad` 6229
`idiomaDelAparato` 2850 · `inclinacionDe` 4705 · `iniciarDibujo` 4817
`iniciarPromptsCanvas` 5212 · `iniciarReplay` 9006 · `iniciarReplayInbox` 7439
`interruptorAjuste` 10353 · `iosSinInstalar` 3419 · `limiteAlcanzado` 4779
`limpiarCanvas` 5300 · `listo` 7596 · `loadQR` 10202
`logRemoteError` 10486 · `loop` 10690 · `manejarLoginGoogle` 4428
`marcarAmistadVista` 5585 · `marcarPresencia` 6157 · `marcarSenal` 4538
`marcarVisto` 7076 · `medirLienzoReplay` 8967 · `miniaturaDeTrazos` 6760
`mostrarApp` 3922 · `mostrarArranca` 5143 · `mostrarIdea` 5177
`mostrarLogin` 3607 · `mostrarPantallaUsername` 3828 · `mostrarPrimeraVez` 5832
`mostrarReto` 5157 · `mostrarVerificacion` 3618 · `muxarMP4` 8238
`normalizarUsername` 3646 · `ocultarPrompt` 5195 · `ocultarTodasLasPantallas` 3572
`openPopup` 4926 · `paisAproximado` 3105 · `pararDibujo` 4871
`pedirCuenta` 4024 · `perfilDe` 5601 · `pintar` 10359
`pintarAmigosAjustes` 9465 · `pintarBloqueados` 9415 · `pintarCajaBienvenida` 9360
`pintarCarrusel` 6300 · `pintarContadorEnviados` 7121 · `pintarCuadroVideo` 8483
`pintarEnviados` 7141 · `pintarFilaNotif` 3502 · `pintarFirmaVideo` 8134
`pintarFrase` 5096 · `pintarMiIdentidad` 4099 · `pintarMotivoCuenta` 3597
`pintarReto` 3332 · `pintarSenal` 4522 · `poner` 7586
`ponerPunto` 6177 · `posicionarVoladorEnLogin` 9273 · `preguntarPorQueSeVa` 9642
`prepararFirmaVideo` 8099 · `prepararVideo` 8337 · `puedeCompartirse` 7408
`rechazarSolicitud` 5785 · `rectRedondo` 7662 · `recuperarBorrador` 3998
`redibujar` 5015 · `redo` 5003 · `refPrivado` 3683
`refrescarPuntos` 6135 · `refrescarTokenPush` 3429 · `rehacerEscuchaAmistades` 5691
`renderInbox` 7216 · `reproducirLoop` 9026 · `resetPromptTimer` 5206
`responder` 7468 · `retoDelDia` 3322 · `safeUrl` 2868
`salirModoRespuesta` 7522 · `saneaTrazos` 6724 · `selloPrivado` 7132
`semanaActual` 3326 · `sesionLoBastanteReciente` 9767 · `setupCanvas` 4572
`showExpired` 10848 · `showPrivado` 10852 · `sigueSiendoAmigo` 6681
`solicitudesPendientes` 5741 · `ssAlert` 9241 · `ssConfirm` 9231
`ssModal` 9168 · `ssPrompt` 9236 · `ssPromptLargo` 9245
`syncReplayToggle` 10316 · `t` 2858 · `textoReto` 3328
`toast` 9097 · `uidDeApodo` 3704 · `uidPorConsultaVieja` 3717
`undo` 4988 · `updateThumbSize` 4942 · `videoExacto` 8507
`videoGrabado` 8593 · `vigilarAmistades` 5615 · `vigilarBloqueados` 6441
`vigilarEnviados` 7093 · `vigilarSenal` 4554 · `vigilarUsername` 3789
`volarAlHeader` 9278 · `volverAlLienzo` 4037 · `waitFirebase` 10575
`yaVioLaPrimeraVez` 5826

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

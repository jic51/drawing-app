# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-29

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.766 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6165 |
| `identidad` | De dónde sale ese nombre | 6146 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4047 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3229 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7532 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3171 |
| `comprimirGaps` | Acortar las pausas del replay | 8820 |
| `redibujar` | Limpiar + fondo + trazos | 4932 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8853 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6903 |
| `fallo` | Cómo se avisa de un error | 7454 |
| `daIgual` | Errores que de verdad dan igual | 6188 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3935 |
| `muxarMP4` | El MP4 escrito a mano | 8124 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8223 |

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
| 360–778 | APP PRINCIPAL |
| 779–838 | LA BARRA DE DESCARGA |
| 839–852 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 853–1039 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1040–1084 | OVERLAY DE REPLAY — completamente limpio |
| 1085–1105 | TOOLBAR INFERIOR MÓVIL |
| 1106–1164 | RESPONSIVE MOBILE (< 768px) |
| 1165–1273 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1274–2234 | PANEL DE SETTINGS |
| 2235–2248 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2249–2277 | ALMACENAMIENTO SEGURO |
| 2278–3248 | SISTEMA I18N — inglés / español |
| 3249–3308 | RETO SEMANAL — el mismo para todo el mundo |
| 3309–3516 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3517–3582 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3583–3599 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3600–3889 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3890–4161 | R2 — DIBUJAR SIN CUENTA |
| 4162–4443 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4444–4579 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4580–4978 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4979–5166 | SUGERENCIAS SOBRE EL LIENZO |
| 5167–5195 | DENUNCIAR CONTENIDO |
| 5196–5236 | COMPARTIR UN ENLACE |
| 5237–5428 | CARRUSEL DE CONTACTOS |
| 5429–5462 | LAS AMISTADES, EN VIVO |
| 5463–5641 | QUÉ ES «NUEVO» — y por qué cambió |
| 5642–5709 | SOLICITUDES DE AMISTAD |
| 5710–5866 | LA PRIMERA VEZ |
| 5867–6017 | LA VENTANA AL ENTRAR |
| 6018–6109 | QUIÉN ESTÁ CONECTADO |
| 6110–6125 | LA CUENTA DEL CREADOR |
| 6126–6167 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6168–6376 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6377–6467 | ENVIAR → replay automático del propio dibujo |
| 6468–6560 | BLOQUEAR A ALGUIEN |
| 6561–6584 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6585–6761 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6762–6953 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6954–7347 | LA PESTAÑA DE ENVIADOS |
| 7348–7387 | MODO RESPUESTA |
| 7388–7389 | GUARDAR (PNG + VIDEO + SKS) |
| 7390–7401 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7402–7675 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7676–7711 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7712–7847 | EL CANDADO: ¿PUEDE COMPARTIRLO QUIEN LO RECIBA? |
| 7848–8030 | VIDEO VERTICAL PARA COMPARTIR |
| 8031–8610 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8611–8644 | FORMATO .SKS — SketchSend Stroke Format |
| 8645–8695 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8696–8796 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8797–8980 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8981–9001 | UTILIDADES |
| 9002–9151 | AVISO FLOTANTE |
| 9152–9225 | TÍTULO VOLADOR — transición animada login → header |
| 9226–9235 | PANEL DE SETTINGS |
| 9236–9485 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9486–9493 | PERFIL DE UN AMIGO |
| 9494–10302 | BORRAR LA CUENTA |
| 10303–10307 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10308–10352 | applySeason(); |
| 10353–10395 | ERROR LOGGING — captura errores de dispositivos reales |
| 10396–10424 | SERVICE WORKER — registro con detección de actualización |
| 10425–10766 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8108 · `_unir` 8102 · `abrir` 7421
`abrirAgregarAmigo` 5286 · `abrirEnviadas` 5931 · `abrirInbox` 7221
`abrirLienzoInvitado` 3992 · `abrirOpinion` 8701 · `abrirPerfilAmigo` 9820
`abrirSettings` 9406 · `abrirSolicitud` 5965 · `abrirTramo` 4722
`aceptarSolicitud` 5691 · `activarNotificaciones` 3420 · `activate` 10100
`actualizarBadge` 6850 · `actualizarBotones` 4828 · `agregarAmigo` 5357
`ajustarReto` 5044 · `amistadesYaVistas` 5498 · `applyLang` 2826
`applySeason` 3298 · `applyTheme` 10160 · `arrancarPresencia` 6082
`arrancarRelojes` 6917 · `aspectoDe` 6609 · `aviso` 9011
`bloquear` 6492 · `borrarCuenta` 9673 · `buildCarousel` 6348
`buscarDestinatario` 3702 · `buscarUid` 3674 · `caducaDe` 6626
`cajaDeTrazos` 3143 · `cajaPrompt` 5004 · `cambiarFrase` 5018
`cambiarPestana` 7047 · `cargar` 10253 · `cargarAmigos` 5245
`cargarBandeja` 6769 · `carruselVistoDesde` 5489 · `cerrar` 7464
`cerrarInbox` 7232 · `cerrarReplay` 8960 · `cerrarSettings` 9948
`cerrarVisor` 10700 · `checkLogin` 4146 · `clavePrimeraVez` 5738
`codecDelVideo` 8208 · `compartirDibujoRecibido` 7264 · `compartirEnlace` 5204
`comprimirGaps` 8820 · `contextoFirebase` 5424 · `coords` 4628
`copiarEnlaceDelDibujo` 7788 · `crearEnlacePublico` 7768 · `cuadro` 8504
`cuadro` 10625 · `daIgual` 6188 · `datosPrivados` 3636
`dentroDelLienzo` 4715 · `dentroDelLimiteDeEnvio` 6383 · `denunciar` 5173
`desbloquear` 6528 · `descargar` 7473 · `descargarDataURL` 7490
`descubrir` 72 · `despedirse` 9599 · `diaActual` 3270
`dibujar` 4748 · `dibujarFirma` 7532 · `doLogout` 4155
`empezarTrazo` 4611 · `encuadrar` 3171 · `enlaceInvitacion` 3037
`entrarModoRespuesta` 7353 · `enviarSketchFirestore` 6676 · `esAmistadNueva` 5511
`esc` 2812 · `esconderArranca` 5068 · `esCreador` 6121
`esDark` 3197 · `esIos` 3445 · `estaBloqueado` 6488
`estadoPresencia` 6036 · `estadoUsername` 3685 · `etiquetaDe` 6165
`fallo` 6192 · `fallo` 7454 · `faseDeCuadro` 8363
`fcmDisponible` 3443 · `filaPersona` 5891 · `finalizarLogin` 4068
`finPantalla` 10740 · `firmaDelDibujo` 7750 · `fondoCanvas` 3238
`fondoDelDibujo` 3229 · `formatoCuenta` 6903 · `formatoVideo` 7883
`genAvatar` 9137 · `generarShortCode` 3062 · `getBaseUrl` 3047
`getPrompts` 5002 · `getScaleTransform` 3131 · `grosor` 4653
`guardarBienvenida` 9262 · `guardarBorrador` 3935 · `guardarBorradorPronto` 3930
`guardarPrivado` 3649 · `hayCuenta` 3920 · `hayReto` 3268
`identidad` 6146 · `idiomaDelAparato` 2801 · `inclinacionDe` 4622
`iniciarDibujo` 4734 · `iniciarPromptsCanvas` 5129 · `iniciarReplay` 8892
`iniciarReplayInbox` 7287 · `interruptorAjuste` 10239 · `iosSinInstalar` 3368
`limiteAlcanzado` 4696 · `limpiarCanvas` 5217 · `listo` 7444
`loadQR` 10088 · `logRemoteError` 10372 · `loop` 10576
`manejarLoginGoogle` 4361 · `marcarAmistadVista` 5502 · `marcarPresencia` 6074
`marcarSenal` 4471 · `marcarVisto` 6942 · `medirLienzoReplay` 8853
`miniaturaDeTrazos` 6634 · `mostrarApp` 3870 · `mostrarArranca` 5060
`mostrarIdea` 5094 · `mostrarLogin` 3556 · `mostrarPantallaUsername` 3777
`mostrarPrimeraVez` 5749 · `mostrarReto` 5074 · `mostrarVerificacion` 3567
`muxarMP4` 8124 · `normalizarUsername` 3595 · `ocultarPrompt` 5112
`ocultarTodasLasPantallas` 3521 · `openPopup` 4843 · `paisAproximado` 3054
`pararDibujo` 4788 · `pedirCuenta` 3972 · `perfilDe` 5518
`pintar` 10245 · `pintarAmigosAjustes` 9351 · `pintarBloqueados` 9301
`pintarCajaBienvenida` 9246 · `pintarCandado` 7729 · `pintarCarrusel` 6217
`pintarContadorEnviados` 6986 · `pintarCuadroVideo` 8369 · `pintarEnviados` 6993
`pintarFilaNotif` 3451 · `pintarFirmaVideo` 8020 · `pintarFrase` 5013
`pintarMiIdentidad` 4047 · `pintarMotivoCuenta` 3546 · `pintarReto` 3281
`pintarSenal` 4455 · `poner` 7434 · `ponerPunto` 6094
`posicionarVoladorEnLogin` 9159 · `preguntarPorQueSeVa` 9528 · `prepararFirmaVideo` 7985
`prepararVideo` 8223 · `puedeCompartirse` 7256 · `rechazarSolicitud` 5702
`rectRedondo` 7510 · `recuperarBorrador` 3946 · `redibujar` 4932
`redo` 4920 · `refPrivado` 3632 · `refrescarPuntos` 6052
`refrescarTokenPush` 3378 · `rehacerEscuchaAmistades` 5608 · `renderInbox` 7065
`reproducirLoop` 8912 · `resetPromptTimer` 5123 · `responder` 7316
`retoDelDia` 3271 · `safeUrl` 2819 · `salirModoRespuesta` 7370
`saneaTrazos` 6598 · `semanaActual` 3275 · `sesionLoBastanteReciente` 9653
`setupCanvas` 4505 · `showExpired` 10734 · `showPrivado` 10738
`sigueSiendoAmigo` 6555 · `solicitudesPendientes` 5658 · `ssAlert` 9127
`ssConfirm` 9117 · `ssModal` 9054 · `ssPrompt` 9122
`ssPromptLargo` 9131 · `syncReplayToggle` 10202 · `t` 2809
`textoReto` 3277 · `toast` 8983 · `uidDeApodo` 3653
`uidPorConsultaVieja` 3666 · `undo` 4905 · `updateThumbSize` 4859
`videoExacto` 8393 · `videoGrabado` 8479 · `vigilarAmistades` 5532
`vigilarBloqueados` 6358 · `vigilarEnviados` 6959 · `vigilarSenal` 4487
`vigilarUsername` 3738 · `volarAlHeader` 9164 · `volverAlLienzo` 3985
`waitFirebase` 10461 · `yaVioLaPrimeraVez` 5743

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

# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-17

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.359 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 5982 |
| `identidad` | De dónde sale ese nombre | 5963 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 3864 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3147 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7253 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3089 |
| `comprimirGaps` | Acortar las pausas del replay | 8483 |
| `redibujar` | Limpiar + fondo + trazos | 4749 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8516 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6703 |
| `fallo` | Cómo se avisa de un error | 7175 |
| `daIgual` | Errores que de verdad dan igual | 6005 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3752 |
| `muxarMP4` | El MP4 escrito a mano | 7787 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 7886 |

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
| 1029–1047 | OVERLAY DE REPLAY — completamente limpio |
| 1048–1068 | TOOLBAR INFERIOR MÓVIL |
| 1069–1127 | RESPONSIVE MOBILE (< 768px) |
| 1128–1236 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1237–2180 | PANEL DE SETTINGS |
| 2181–2194 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2195–2223 | ALMACENAMIENTO SEGURO |
| 2224–3166 | SISTEMA I18N — inglés / español |
| 3167–3226 | RETO SEMANAL — el mismo para todo el mundo |
| 3227–3432 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3433–3498 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3499–3706 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3707–3978 | R2 — DIBUJAR SIN CUENTA |
| 3979–4260 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4261–4396 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4397–4795 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4796–4983 | SUGERENCIAS SOBRE EL LIENZO |
| 4984–5012 | DENUNCIAR CONTENIDO |
| 5013–5053 | COMPARTIR UN ENLACE |
| 5054–5245 | CARRUSEL DE CONTACTOS |
| 5246–5279 | LAS AMISTADES, EN VIVO |
| 5280–5458 | QUÉ ES «NUEVO» — y por qué cambió |
| 5459–5526 | SOLICITUDES DE AMISTAD |
| 5527–5683 | LA PRIMERA VEZ |
| 5684–5834 | LA VENTANA AL ENTRAR |
| 5835–5926 | QUIÉN ESTÁ CONECTADO |
| 5927–5942 | LA CUENTA DEL CREADOR |
| 5943–5984 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 5985–6186 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6187–6277 | ENVIAR → replay automático del propio dibujo |
| 6278–6370 | BLOQUEAR A ALGUIEN |
| 6371–6394 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6395–6565 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6566–6753 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6754–7068 | LA PESTAÑA DE ENVIADOS |
| 7069–7108 | MODO RESPUESTA |
| 7109–7110 | GUARDAR (PNG + VIDEO + SKS) |
| 7111–7122 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7123–7396 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7397–7510 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7511–7693 | VIDEO VERTICAL PARA COMPARTIR |
| 7694–8273 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8274–8307 | FORMATO .SKS — SketchSend Stroke Format |
| 8308–8358 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8359–8459 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8460–8630 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8631–8651 | UTILIDADES |
| 8652–8801 | AVISO FLOTANTE |
| 8802–8875 | TÍTULO VOLADOR — transición animada login → header |
| 8876–8885 | PANEL DE SETTINGS |
| 8886–9133 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9134–9141 | PERFIL DE UN AMIGO |
| 9142–9909 | BORRAR LA CUENTA |
| 9910–9914 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 9915–9959 | applySeason(); |
| 9960–10002 | ERROR LOGGING — captura errores de dispositivos reales |
| 10003–10031 | SERVICE WORKER — registro con detección de actualización |
| 10032–10359 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 7771 · `_unir` 7765 · `abrir` 7142
`abrirAgregarAmigo` 5103 · `abrirEnviadas` 5748 · `abrirInbox` 7016
`abrirLienzoInvitado` 3809 · `abrirOpinion` 8364 · `abrirPerfilAmigo` 9456
`abrirSettings` 9056 · `abrirSolicitud` 5782 · `abrirTramo` 4539
`aceptarSolicitud` 5508 · `activarNotificaciones` 3336 · `activate` 9723
`actualizarBadge` 6650 · `actualizarBotones` 4645 · `agregarAmigo` 5174
`ajustarReto` 4861 · `amistadesYaVistas` 5315 · `applyLang` 2748
`applySeason` 3216 · `applyTheme` 9783 · `arrancarPresencia` 5899
`arrancarRelojes` 6717 · `aspectoDe` 6419 · `aviso` 8661
`bloquear` 6302 · `borrarCuenta` 9321 · `buildCarousel` 6165
`buscarDestinatario` 3534 · `caducaDe` 6436 · `cajaDeTrazos` 3061
`cajaPrompt` 4821 · `cambiarFrase` 4835 · `cambiarPestana` 6842
`cargarAmigos` 5062 · `cargarBandeja` 6573 · `cargarDiario` 9864
`carruselVistoDesde` 5306 · `cerrar` 7185 · `cerrarInbox` 7027
`cerrarReplay` 8618 · `cerrarSettings` 9584 · `cerrarVisor` 10307
`checkLogin` 3963 · `clavePrimeraVez` 5555 · `codecDelVideo` 7871
`compartirEnlace` 5021 · `comprimirGaps` 8483 · `contextoFirebase` 5241
`coords` 4445 · `copiarEnlaceDelDibujo` 7439 · `cuadro` 8167
`cuadro` 10232 · `daIgual` 6005 · `dentroDelLienzo` 4532
`dentroDelLimiteDeEnvio` 6193 · `denunciar` 4990 · `desbloquear` 6338
`descargar` 7194 · `descargarDataURL` 7211 · `descubrir` 72
`despedirse` 9247 · `diaActual` 3188 · `dibujar` 4565
`dibujarFirma` 7253 · `doLogout` 3972 · `empezarTrazo` 4428
`encuadrar` 3089 · `enlaceInvitacion` 2955 · `entrarModoRespuesta` 7074
`enviarSketchFirestore` 6486 · `esAmistadNueva` 5328 · `esc` 2734
`esconderArranca` 4885 · `esCreador` 5938 · `esDark` 3115
`esIos` 3361 · `estaBloqueado` 6298 · `estadoPresencia` 5853
`estadoUsername` 3516 · `etiquetaDe` 5982 · `fallo` 6009
`fallo` 7175 · `faseDeCuadro` 8026 · `fcmDisponible` 3359
`filaPersona` 5708 · `finalizarLogin` 3885 · `firmaDelDibujo` 7433
`fondoCanvas` 3156 · `fondoDelDibujo` 3147 · `formatoCuenta` 6703
`formatoVideo` 7546 · `genAvatar` 8787 · `generarShortCode` 2980
`getBaseUrl` 2965 · `getPrompts` 4819 · `getScaleTransform` 3049
`grosor` 4470 · `guardarBienvenida` 8912 · `guardarBorrador` 3752
`guardarBorradorPronto` 3747 · `hayCuenta` 3737 · `hayReto` 3186
`identidad` 5963 · `idiomaDelAparato` 2723 · `inclinacionDe` 4439
`iniciarDibujo` 4551 · `iniciarPromptsCanvas` 4946 · `iniciarReplay` 8550
`iniciarReplayInbox` 7036 · `iosSinInstalar` 3286 · `limiteAlcanzado` 4513
`limpiarCanvas` 5034 · `listo` 7165 · `loadQR` 9711
`logRemoteError` 9979 · `loop` 10183 · `manejarLoginGoogle` 4178
`marcarAmistadVista` 5319 · `marcarPresencia` 5891 · `marcarSenal` 4288
`marcarVisto` 6742 · `medirLienzoReplay` 8516 · `miniaturaDeTrazos` 6444
`mostrarApp` 3687 · `mostrarArranca` 4877 · `mostrarIdea` 4911
`mostrarLogin` 3472 · `mostrarPantallaUsername` 3613 · `mostrarPrimeraVez` 5566
`mostrarReto` 4891 · `mostrarVerificacion` 3483 · `muxarMP4` 7787
`normalizarUsername` 3511 · `ocultarPrompt` 4929 · `ocultarTodasLasPantallas` 3437
`onTouch` 7049 · `openPopup` 4660 · `paisAproximado` 2972
`pararDibujo` 4605 · `pedirCuenta` 3789 · `perfilDe` 5335
`pintarAmigosAjustes` 9001 · `pintarBloqueados` 8951 · `pintarCajaBienvenida` 8896
`pintarCarrusel` 6034 · `pintarContadorEnviados` 6785 · `pintarCuadroVideo` 8032
`pintarEnviados` 6792 · `pintarFilaNotif` 3367 · `pintarFirmaVideo` 7683
`pintarFrase` 4830 · `pintarMiIdentidad` 3864 · `pintarMotivoCuenta` 3462
`pintarReto` 3199 · `pintarSenal` 4272 · `poner` 7155
`ponerPunto` 5911 · `posicionarVoladorEnLogin` 8809 · `preguntarPorQueSeVa` 9176
`prepararFirmaVideo` 7648 · `prepararVideo` 7886 · `rechazarSolicitud` 5519
`rectRedondo` 7231 · `recuperarBorrador` 3763 · `redibujar` 4749
`redo` 4737 · `refrescarPuntos` 5869 · `refrescarTokenPush` 3296
`rehacerEscuchaAmistades` 5425 · `renderInbox` 6860 · `reproducirLoop` 8570
`resetPromptTimer` 4940 · `retoDelDia` 3189 · `safeUrl` 2741
`salirModoRespuesta` 7091 · `saneaTrazos` 6408 · `semanaActual` 3193
`sesionLoBastanteReciente` 9301 · `setupCanvas` 4322 · `showExpired` 10334
`sigueSiendoAmigo` 6365 · `solicitudesPendientes` 5475 · `ssAlert` 8777
`ssConfirm` 8767 · `ssModal` 8704 · `ssPrompt` 8772
`ssPromptLargo` 8781 · `syncDiarioToggle` 9856 · `syncReplayToggle` 9825
`t` 2731 · `textoReto` 3195 · `toast` 8633
`undo` 4722 · `updateThumbSize` 4676 · `videoExacto` 8056
`videoGrabado` 8142 · `vigilarAmistades` 5349 · `vigilarBloqueados` 6175
`vigilarEnviados` 6759 · `vigilarSenal` 4304 · `vigilarUsername` 3574
`volarAlHeader` 8814 · `volverAlLienzo` 3802 · `waitFirebase` 10068
`yaVioLaPrimeraVez` 5560

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 658 | Las 5 funciones de servidor |
| `firestore.rules` | 318 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 52 | `onDocumentCreated` |
| `notifySketchViewed` | 120 | `onDocumentUpdated` |
| `emparejarConCreador` | 205 | `onDocumentCreated` |
| `avisoDiario` | 352 | `onSchedule` |
| `correoBienvenida` | 590 | `onDocumentCreated` |

---

## Las pruebas

| Archivo | Qué cubre |
|---|---|
| `test-agregar-amigo.js` | La ventana de agregar amigo avisa MIENTRAS escribes? |
| `test-badge-nuevo.js` | Se ve ENTERA la etiqueta NEW del carrusel? |
| `test-bloqueo.js` | Bloquear, el dibujo de bienvenida, y la bandeja por días. |
| `test-canvas-ratio.js` | Prueba: la forma del lienzo.     REGLA NUEVA (2026-11-23). Antes era 9:16 clavado en todos |
| `test-carousel.js` | Prueba: el carrusel de la galería gira SIN FIN y sin saltos.     Antes, al llegar al últim |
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
| `test-prompts.js` | Prueba: las sugerencias sobre el lienzo.     Son dos cosas distintas que antes se mezclaba |
| `test-routing.js` | Prueba: las rutas del sitio.     La raíz es la landing y la app vive en /app/. Lo delicado |
| `test-seguridad.js` | Lo que entra de fuera, y lo que no puede costar dinero. |
| `test-sin-cuenta.js` | R2 — dibujar sin cuenta. |
| `test-tema.js` | El tema de la APP manda sobre el del sistema? |
| `test-video-exacto.js` | El vídeo que se descarga sale cuadro a cuadro, sin un solo atasco? |
| `test-video-fluidez.js` | El video sale entero y sin saltos? |
| `test-video.js` | Prueba: el video vertical para compartir.     Lo que vigila, que es justo lo que lo haría |
| `test-visor-enlace.js` | El enlace `?view=` — lo que Jose vio al abrir uno de verdad, el 2026-12-01. |

Se ejecutan todas con `./test-todo.sh` (Chromium y WebKit).

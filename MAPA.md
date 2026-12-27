# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-27

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.499 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6019 |
| `identidad` | De dónde sale ese nombre | 6000 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 3901 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3184 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7364 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3126 |
| `comprimirGaps` | Acortar las pausas del replay | 8610 |
| `redibujar` | Limpiar + fondo + trazos | 4786 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8643 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6740 |
| `fallo` | Cómo se avisa de un error | 7286 |
| `daIgual` | Errores que de verdad dan igual | 6042 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3789 |
| `muxarMP4` | El MP4 escrito a mano | 7914 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8013 |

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
| 2255–3203 | SISTEMA I18N — inglés / español |
| 3204–3263 | RETO SEMANAL — el mismo para todo el mundo |
| 3264–3469 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3470–3535 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3536–3743 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3744–4015 | R2 — DIBUJAR SIN CUENTA |
| 4016–4297 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4298–4433 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4434–4832 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4833–5020 | SUGERENCIAS SOBRE EL LIENZO |
| 5021–5049 | DENUNCIAR CONTENIDO |
| 5050–5090 | COMPARTIR UN ENLACE |
| 5091–5282 | CARRUSEL DE CONTACTOS |
| 5283–5316 | LAS AMISTADES, EN VIVO |
| 5317–5495 | QUÉ ES «NUEVO» — y por qué cambió |
| 5496–5563 | SOLICITUDES DE AMISTAD |
| 5564–5720 | LA PRIMERA VEZ |
| 5721–5871 | LA VENTANA AL ENTRAR |
| 5872–5963 | QUIÉN ESTÁ CONECTADO |
| 5964–5979 | LA CUENTA DEL CREADOR |
| 5980–6021 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6022–6223 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6224–6314 | ENVIAR → replay automático del propio dibujo |
| 6315–6407 | BLOQUEAR A ALGUIEN |
| 6408–6431 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6432–6602 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6603–6790 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6791–7179 | LA PESTAÑA DE ENVIADOS |
| 7180–7219 | MODO RESPUESTA |
| 7220–7221 | GUARDAR (PNG + VIDEO + SKS) |
| 7222–7233 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7234–7507 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7508–7637 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7638–7820 | VIDEO VERTICAL PARA COMPARTIR |
| 7821–8400 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8401–8434 | FORMATO .SKS — SketchSend Stroke Format |
| 8435–8485 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8486–8586 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8587–8770 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8771–8791 | UTILIDADES |
| 8792–8941 | AVISO FLOTANTE |
| 8942–9015 | TÍTULO VOLADOR — transición animada login → header |
| 9016–9025 | PANEL DE SETTINGS |
| 9026–9273 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9274–9281 | PERFIL DE UN AMIGO |
| 9282–10049 | BORRAR LA CUENTA |
| 10050–10054 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10055–10099 | applySeason(); |
| 10100–10142 | ERROR LOGGING — captura errores de dispositivos reales |
| 10143–10171 | SERVICE WORKER — registro con detección de actualización |
| 10172–10499 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 7898 · `_unir` 7892 · `abrir` 7253
`abrirAgregarAmigo` 5140 · `abrirEnviadas` 5785 · `abrirInbox` 7053
`abrirLienzoInvitado` 3846 · `abrirOpinion` 8491 · `abrirPerfilAmigo` 9596
`abrirSettings` 9196 · `abrirSolicitud` 5819 · `abrirTramo` 4576
`aceptarSolicitud` 5545 · `activarNotificaciones` 3373 · `activate` 9863
`actualizarBadge` 6687 · `actualizarBotones` 4682 · `agregarAmigo` 5211
`ajustarReto` 4898 · `amistadesYaVistas` 5352 · `applyLang` 2785
`applySeason` 3253 · `applyTheme` 9923 · `arrancarPresencia` 5936
`arrancarRelojes` 6754 · `aspectoDe` 6456 · `aviso` 8801
`bloquear` 6339 · `borrarCuenta` 9461 · `buildCarousel` 6202
`buscarDestinatario` 3571 · `caducaDe` 6473 · `cajaDeTrazos` 3098
`cajaPrompt` 4858 · `cambiarFrase` 4872 · `cambiarPestana` 6879
`cargarAmigos` 5099 · `cargarBandeja` 6610 · `cargarDiario` 10004
`carruselVistoDesde` 5343 · `cerrar` 7296 · `cerrarInbox` 7064
`cerrarReplay` 8750 · `cerrarSettings` 9724 · `cerrarVisor` 10447
`checkLogin` 4000 · `clavePrimeraVez` 5592 · `codecDelVideo` 7998
`compartirDibujoRecibido` 7096 · `compartirEnlace` 5058 · `comprimirGaps` 8610
`contextoFirebase` 5278 · `coords` 4482 · `copiarEnlaceDelDibujo` 7578
`crearEnlacePublico` 7562 · `cuadro` 8294 · `cuadro` 10372
`daIgual` 6042 · `dentroDelLienzo` 4569 · `dentroDelLimiteDeEnvio` 6230
`denunciar` 5027 · `desbloquear` 6375 · `descargar` 7305
`descargarDataURL` 7322 · `descubrir` 72 · `despedirse` 9387
`diaActual` 3225 · `dibujar` 4602 · `dibujarFirma` 7364
`doLogout` 4009 · `empezarTrazo` 4465 · `encuadrar` 3126
`enlaceInvitacion` 2992 · `entrarModoRespuesta` 7185 · `enviarSketchFirestore` 6523
`esAmistadNueva` 5365 · `esc` 2771 · `esconderArranca` 4922
`esCreador` 5975 · `esDark` 3152 · `esIos` 3398
`estaBloqueado` 6335 · `estadoPresencia` 5890 · `estadoUsername` 3553
`etiquetaDe` 6019 · `fallo` 6046 · `fallo` 7286
`faseDeCuadro` 8153 · `fcmDisponible` 3396 · `filaPersona` 5745
`finalizarLogin` 3922 · `firmaDelDibujo` 7544 · `fondoCanvas` 3193
`fondoDelDibujo` 3184 · `formatoCuenta` 6740 · `formatoVideo` 7673
`genAvatar` 8927 · `generarShortCode` 3017 · `getBaseUrl` 3002
`getPrompts` 4856 · `getScaleTransform` 3086 · `grosor` 4507
`guardarBienvenida` 9052 · `guardarBorrador` 3789 · `guardarBorradorPronto` 3784
`hayCuenta` 3774 · `hayReto` 3223 · `identidad` 6000
`idiomaDelAparato` 2760 · `inclinacionDe` 4476 · `iniciarDibujo` 4588
`iniciarPromptsCanvas` 4983 · `iniciarReplay` 8682 · `iniciarReplayInbox` 7119
`iosSinInstalar` 3323 · `limiteAlcanzado` 4550 · `limpiarCanvas` 5071
`listo` 7276 · `loadQR` 9851 · `logRemoteError` 10119
`loop` 10323 · `manejarLoginGoogle` 4215 · `marcarAmistadVista` 5356
`marcarPresencia` 5928 · `marcarSenal` 4325 · `marcarVisto` 6779
`medirLienzoReplay` 8643 · `miniaturaDeTrazos` 6481 · `mostrarApp` 3724
`mostrarArranca` 4914 · `mostrarIdea` 4948 · `mostrarLogin` 3509
`mostrarPantallaUsername` 3650 · `mostrarPrimeraVez` 5603 · `mostrarReto` 4928
`mostrarVerificacion` 3520 · `muxarMP4` 7914 · `normalizarUsername` 3548
`ocultarPrompt` 4966 · `ocultarTodasLasPantallas` 3474 · `openPopup` 4697
`paisAproximado` 3009 · `pararDibujo` 4642 · `pedirCuenta` 3826
`perfilDe` 5372 · `pintarAmigosAjustes` 9141 · `pintarBloqueados` 9091
`pintarCajaBienvenida` 9036 · `pintarCarrusel` 6071 · `pintarContadorEnviados` 6822
`pintarCuadroVideo` 8159 · `pintarEnviados` 6829 · `pintarFilaNotif` 3404
`pintarFirmaVideo` 7810 · `pintarFrase` 4867 · `pintarMiIdentidad` 3901
`pintarMotivoCuenta` 3499 · `pintarReto` 3236 · `pintarSenal` 4309
`poner` 7266 · `ponerPunto` 5948 · `posicionarVoladorEnLogin` 8949
`preguntarPorQueSeVa` 9316 · `prepararFirmaVideo` 7775 · `prepararVideo` 8013
`puedeCompartirse` 7088 · `rechazarSolicitud` 5556 · `rectRedondo` 7342
`recuperarBorrador` 3800 · `redibujar` 4786 · `redo` 4774
`refrescarPuntos` 5906 · `refrescarTokenPush` 3333 · `rehacerEscuchaAmistades` 5462
`renderInbox` 6897 · `reproducirLoop` 8702 · `resetPromptTimer` 4977
`responder` 7148 · `retoDelDia` 3226 · `safeUrl` 2778
`salirModoRespuesta` 7202 · `saneaTrazos` 6445 · `semanaActual` 3230
`sesionLoBastanteReciente` 9441 · `setupCanvas` 4359 · `showExpired` 10474
`sigueSiendoAmigo` 6402 · `solicitudesPendientes` 5512 · `ssAlert` 8917
`ssConfirm` 8907 · `ssModal` 8844 · `ssPrompt` 8912
`ssPromptLargo` 8921 · `syncDiarioToggle` 9996 · `syncReplayToggle` 9965
`t` 2768 · `textoReto` 3232 · `toast` 8773
`undo` 4759 · `updateThumbSize` 4713 · `videoExacto` 8183
`videoGrabado` 8269 · `vigilarAmistades` 5386 · `vigilarBloqueados` 6212
`vigilarEnviados` 6796 · `vigilarSenal` 4341 · `vigilarUsername` 3611
`volarAlHeader` 8954 · `volverAlLienzo` 3839 · `waitFirebase` 10208
`yaVioLaPrimeraVez` 5597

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

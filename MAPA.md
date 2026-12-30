# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-30

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.963 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6275 |
| `identidad` | De dónde sale ese nombre | 6256 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4126 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3307 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7767 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3249 |
| `comprimirGaps` | Acortar las pausas del replay | 9017 |
| `redibujar` | Limpiar + fondo + trazos | 5042 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 9050 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 7084 |
| `fallo` | Cómo se avisa de un error | 7689 |
| `daIgual` | Errores que de verdad dan igual | 6298 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 4014 |
| `muxarMP4` | El MP4 escrito a mano | 8321 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8420 |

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
| 360–835 | APP PRINCIPAL |
| 836–895 | LA BARRA DE DESCARGA |
| 896–909 | BADGE DE NOTIFICACIÓN EN BANDEJA |
| 910–1096 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1097–1147 | OVERLAY DE REPLAY — completamente limpio |
| 1148–1168 | TOOLBAR INFERIOR MÓVIL |
| 1169–1227 | RESPONSIVE MOBILE (< 768px) |
| 1228–1336 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1337–2306 | PANEL DE SETTINGS |
| 2307–2320 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2321–2349 | ALMACENAMIENTO SEGURO |
| 2350–3326 | SISTEMA I18N — inglés / español |
| 3327–3386 | RETO SEMANAL — el mismo para todo el mundo |
| 3387–3594 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3595–3660 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3661–3677 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3678–3968 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3969–4240 | R2 — DIBUJAR SIN CUENTA |
| 4241–4537 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4538–4689 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4690–5088 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 5089–5276 | SUGERENCIAS SOBRE EL LIENZO |
| 5277–5305 | DENUNCIAR CONTENIDO |
| 5306–5346 | COMPARTIR UN ENLACE |
| 5347–5538 | CARRUSEL DE CONTACTOS |
| 5539–5572 | LAS AMISTADES, EN VIVO |
| 5573–5751 | QUÉ ES «NUEVO» — y por qué cambió |
| 5752–5819 | SOLICITUDES DE AMISTAD |
| 5820–5976 | LA PRIMERA VEZ |
| 5977–6127 | LA VENTANA AL ENTRAR |
| 6128–6219 | QUIÉN ESTÁ CONECTADO |
| 6220–6235 | LA CUENTA DEL CREADOR |
| 6236–6277 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6278–6486 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6487–6509 | ENVIAR → replay automático del propio dibujo |
| 6510–6640 | ENVIAR, Y ENVIAR EN PRIVADO |
| 6641–6733 | BLOQUEAR A ALGUIEN |
| 6734–6757 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6758–6942 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6943–7134 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 7135–7582 | LA PESTAÑA DE ENVIADOS |
| 7583–7622 | MODO RESPUESTA |
| 7623–7624 | GUARDAR (PNG + VIDEO + SKS) |
| 7625–7636 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7637–7910 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7911–8044 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 8045–8227 | VIDEO VERTICAL PARA COMPARTIR |
| 8228–8807 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8808–8841 | FORMATO .SKS — SketchSend Stroke Format |
| 8842–8892 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8893–8993 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8994–9177 | MOTOR DE REPLAY EN TIEMPO REAL |
| 9178–9198 | UTILIDADES |
| 9199–9348 | AVISO FLOTANTE |
| 9349–9422 | TÍTULO VOLADOR — transición animada login → header |
| 9423–9432 | PANEL DE SETTINGS |
| 9433–9682 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9683–9690 | PERFIL DE UN AMIGO |
| 9691–10499 | BORRAR LA CUENTA |
| 10500–10504 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10505–10549 | applySeason(); |
| 10550–10592 | ERROR LOGGING — captura errores de dispositivos reales |
| 10593–10621 | SERVICE WORKER — registro con detección de actualización |
| 10622–10963 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8305 · `_unir` 8299 · `abrir` 7656
`abrirAgregarAmigo` 5396 · `abrirEnviadas` 6041 · `abrirInbox` 7420
`abrirLienzoInvitado` 4071 · `abrirOpinion` 8898 · `abrirPerfilAmigo` 10017
`abrirSettings` 9603 · `abrirSolicitud` 6075 · `abrirTramo` 4832
`aceptarSolicitud` 5801 · `activarNotificaciones` 3498 · `activate` 10297
`actualizarBadge` 7031 · `actualizarBotones` 4938 · `agregarAmigo` 5467
`ajustarReto` 5154 · `amistadesYaVistas` 5608 · `applyLang` 2902
`applySeason` 3376 · `applyTheme` 10357 · `arrancarPresencia` 6192
`arrancarRelojes` 7098 · `aspectoDe` 6782 · `aviso` 9208
`bloquear` 6665 · `borrarCuenta` 9870 · `buildCarousel` 6458
`buscarDestinatario` 3780 · `buscarUid` 3752 · `caducaDe` 6799
`cajaDeTrazos` 3221 · `cajaPrompt` 5114 · `cambiarFrase` 5128
`cambiarPestana` 7245 · `cargar` 10450 · `cargarAmigos` 5355
`cargarBandeja` 6950 · `carruselVistoDesde` 5599 · `cerrar` 7699
`cerrarInbox` 7431 · `cerrarMenuEnviar` 6524 · `cerrarReplay` 9157
`cerrarSettings` 10145 · `cerrarVisor` 10897 · `checkLogin` 4225
`clavePrimeraVez` 5848 · `codecDelVideo` 8405 · `compartirDibujoRecibido` 7463
`compartirEnlace` 5314 · `comprimirGaps` 9017 · `contextoFirebase` 5534
`coords` 4738 · `copiarEnlaceDelDibujo` 7985 · `crearEnlacePublico` 7965
`cuadro` 8701 · `cuadro` 10822 · `daIgual` 6298
`datosPrivados` 3714 · `dentroDelLienzo` 4825 · `dentroDelLimiteDeEnvio` 6493
`denunciar` 5283 · `desbloquear` 6701 · `descargar` 7708
`descargarDataURL` 7725 · `descubrir` 72 · `despedirse` 9796
`diaActual` 3348 · `dibujar` 4858 · `dibujarFirma` 7767
`doLogout` 4234 · `empezarTrazo` 4721 · `encuadrar` 3249
`enlaceInvitacion` 3115 · `entrarModoRespuesta` 7588 · `enviar` 6571
`enviarSketchFirestore` 6849 · `esAmistadNueva` 5621 · `esc` 2888
`esconderArranca` 5178 · `esCreador` 6231 · `esDark` 3275
`esIos` 3523 · `estaBloqueado` 6661 · `estadoPresencia` 6146
`estadoUsername` 3763 · `etiquetaDe` 6275 · `fallo` 6302
`fallo` 7689 · `faseDeCuadro` 8560 · `fcmDisponible` 3521
`filaPersona` 6001 · `finalizarLogin` 4147 · `finPantalla` 10937
`firmaDelDibujo` 7947 · `fondoCanvas` 3316 · `fondoDelDibujo` 3307
`formatoCuenta` 7084 · `formatoVideo` 8080 · `genAvatar` 9334
`generarShortCode` 3140 · `getBaseUrl` 3125 · `getPrompts` 5112
`getScaleTransform` 3209 · `grosor` 4763 · `guardarBienvenida` 9459
`guardarBorrador` 4014 · `guardarBorradorPronto` 4009 · `guardarPrivado` 3727
`hayCuenta` 3999 · `hayReto` 3346 · `identidad` 6256
`idiomaDelAparato` 2877 · `inclinacionDe` 4732 · `iniciarDibujo` 4844
`iniciarPromptsCanvas` 5239 · `iniciarReplay` 9089 · `iniciarReplayInbox` 7486
`interruptorAjuste` 10436 · `iosSinInstalar` 3446 · `limiteAlcanzado` 4806
`limpiarCanvas` 5327 · `listo` 7679 · `loadQR` 10285
`logRemoteError` 10569 · `loop` 10773 · `manejarLoginGoogle` 4455
`marcarAmistadVista` 5612 · `marcarPresencia` 6184 · `marcarSenal` 4565
`marcarVisto` 7123 · `medirLienzoReplay` 9050 · `miniaturaDeTrazos` 6807
`mostrarApp` 3949 · `mostrarArranca` 5170 · `mostrarIdea` 5204
`mostrarLogin` 3634 · `mostrarPantallaUsername` 3855 · `mostrarPrimeraVez` 5859
`mostrarReto` 5184 · `mostrarVerificacion` 3645 · `muxarMP4` 8321
`normalizarUsername` 3673 · `ocultarPrompt` 5222 · `ocultarTodasLasPantallas` 3599
`openPopup` 4953 · `paisAproximado` 3132 · `pararDibujo` 4898
`pedirCuenta` 4051 · `perfilDe` 5628 · `pintar` 10442
`pintarAmigosAjustes` 9548 · `pintarBloqueados` 9498 · `pintarCajaBienvenida` 9443
`pintarCarrusel` 6327 · `pintarContadorEnviados` 7168 · `pintarCuadroVideo` 8566
`pintarEnviados` 7188 · `pintarFilaNotif` 3529 · `pintarFirmaVideo` 8217
`pintarFrase` 5123 · `pintarMiIdentidad` 4126 · `pintarMotivoCuenta` 3624
`pintarReto` 3359 · `pintarSenal` 4549 · `poner` 7669
`ponerPunto` 6204 · `posicionarVoladorEnLogin` 9356 · `preguntarPorQueSeVa` 9725
`prepararFirmaVideo` 8182 · `prepararVideo` 8420 · `puedeCompartirse` 7455
`rechazarSolicitud` 5812 · `rectRedondo` 7745 · `recuperarBorrador` 4025
`redibujar` 5042 · `redo` 5030 · `refPrivado` 3710
`refrescarPuntos` 6162 · `refrescarTokenPush` 3456 · `rehacerEscuchaAmistades` 5718
`renderInbox` 7263 · `repetirReplay` 7567 · `reproducirLoop` 9109
`resetPromptTimer` 5233 · `responder` 7527 · `retoDelDia` 3349
`safeUrl` 2895 · `salirModoRespuesta` 7605 · `saneaTrazos` 6771
`selloPrivado` 7179 · `semanaActual` 3353 · `sesionLoBastanteReciente` 9850
`setupCanvas` 4599 · `showExpired` 10931 · `showPrivado` 10935
`sigueSiendoAmigo` 6728 · `solicitudesPendientes` 5768 · `ssAlert` 9324
`ssConfirm` 9314 · `ssModal` 9251 · `ssPrompt` 9319
`ssPromptLargo` 9328 · `syncReplayToggle` 10399 · `t` 2885
`textoReto` 3355 · `toast` 9180 · `uidDeApodo` 3731
`uidPorConsultaVieja` 3744 · `undo` 5015 · `updateThumbSize` 4969
`videoExacto` 8590 · `videoGrabado` 8676 · `vigilarAmistades` 5642
`vigilarBloqueados` 6468 · `vigilarEnviados` 7140 · `vigilarSenal` 4581
`vigilarUsername` 3816 · `volarAlHeader` 9361 · `volverAlLienzo` 4064
`waitFirebase` 10658 · `yaVioLaPrimeraVez` 5853

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 988 | Las 5 funciones de servidor |
| `firestore.rules` | 432 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 91 | `onDocumentCreated` |
| `contarEnvio` | 175 | `onDocumentCreated` |
| `avisarCompartido` | 203 | `onDocumentCreated` |
| `notifySketchViewed` | 250 | `onDocumentUpdated` |
| `emparejarConCreador` | 336 | `onDocumentCreated` |
| `avisoDiario` | 484 | `onSchedule` |
| `panelAdmin` | 615 | `onCall` |
| `correoBienvenida` | 904 | `onDocumentCreated` |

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

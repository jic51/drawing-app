# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-09

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.284 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 5992 |
| `identidad` | De dónde sale ese nombre | 5973 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 3874 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3157 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7204 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3099 |
| `comprimirGaps` | Acortar las pausas del replay | 8433 |
| `redibujar` | Limpiar + fondo + trazos | 4759 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8466 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6654 |
| `fallo` | Cómo se avisa de un error | 7126 |
| `daIgual` | Errores que de verdad dan igual | 6015 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3762 |
| `muxarMP4` | El MP4 escrito a mano | 7737 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 7836 |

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
| 842–1038 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 1039–1057 | OVERLAY DE REPLAY — completamente limpio |
| 1058–1078 | TOOLBAR INFERIOR MÓVIL |
| 1079–1137 | RESPONSIVE MOBILE (< 768px) |
| 1138–1246 | RAINBOW HOVER — borde cónico con padding-box/border-box |
| 1247–2190 | PANEL DE SETTINGS |
| 2191–2204 | SKETCHSEND — VERSIÓN DEFINITIVA |
| 2205–2233 | ALMACENAMIENTO SEGURO |
| 2234–3176 | SISTEMA I18N — inglés / español |
| 3177–3236 | RETO SEMANAL — el mismo para todo el mundo |
| 3237–3442 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3443–3508 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3509–3716 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3717–3988 | R2 — DIBUJAR SIN CUENTA |
| 3989–4270 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4271–4406 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4407–4805 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4806–4993 | SUGERENCIAS SOBRE EL LIENZO |
| 4994–5022 | DENUNCIAR CONTENIDO |
| 5023–5063 | COMPARTIR UN ENLACE |
| 5064–5255 | CARRUSEL DE CONTACTOS |
| 5256–5289 | LAS AMISTADES, EN VIVO |
| 5290–5468 | QUÉ ES «NUEVO» — y por qué cambió |
| 5469–5536 | SOLICITUDES DE AMISTAD |
| 5537–5693 | LA PRIMERA VEZ |
| 5694–5844 | LA VENTANA AL ENTRAR |
| 5845–5936 | QUIÉN ESTÁ CONECTADO |
| 5937–5952 | LA CUENTA DEL CREADOR |
| 5953–5994 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 5995–6196 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6197–6287 | ENVIAR → replay automático del propio dibujo |
| 6288–6380 | BLOQUEAR A ALGUIEN |
| 6381–6516 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6517–6704 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6705–7019 | LA PESTAÑA DE ENVIADOS |
| 7020–7059 | MODO RESPUESTA |
| 7060–7061 | GUARDAR (PNG + VIDEO + SKS) |
| 7062–7073 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7074–7347 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7348–7460 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7461–7643 | VIDEO VERTICAL PARA COMPARTIR |
| 7644–8223 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8224–8257 | FORMATO .SKS — SketchSend Stroke Format |
| 8258–8308 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8309–8409 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8410–8580 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8581–8601 | UTILIDADES |
| 8602–8751 | AVISO FLOTANTE |
| 8752–8825 | TÍTULO VOLADOR — transición animada login → header |
| 8826–8835 | PANEL DE SETTINGS |
| 8836–9078 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9079–9086 | PERFIL DE UN AMIGO |
| 9087–9854 | BORRAR LA CUENTA |
| 9855–9859 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 9860–9904 | applySeason(); |
| 9905–9928 | ERROR LOGGING — captura errores de dispositivos reales |
| 9929–9957 | SERVICE WORKER — registro con detección de actualización |
| 9958–10284 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 7721 · `_unir` 7715 · `abrir` 7093
`abrirAgregarAmigo` 5113 · `abrirEnviadas` 5758 · `abrirInbox` 6967
`abrirLienzoInvitado` 3819 · `abrirOpinion` 8314 · `abrirPerfilAmigo` 9401
`abrirSettings` 9001 · `abrirSolicitud` 5792 · `abrirTramo` 4549
`aceptarSolicitud` 5518 · `activarNotificaciones` 3346 · `activate` 9668
`actualizarBadge` 6601 · `actualizarBotones` 4655 · `agregarAmigo` 5184
`ajustarReto` 4871 · `amistadesYaVistas` 5325 · `applyLang` 2758
`applySeason` 3226 · `applyTheme` 9728 · `arrancarPresencia` 5909
`arrancarRelojes` 6668 · `aviso` 8611 · `bloquear` 6312
`borrarCuenta` 9266 · `buildCarousel` 6175 · `buscarDestinatario` 3544
`cajaDeTrazos` 3071 · `cajaPrompt` 4831 · `cambiarFrase` 4845
`cambiarPestana` 6793 · `cargarAmigos` 5072 · `cargarBandeja` 6524
`cargarDiario` 9809 · `carruselVistoDesde` 5316 · `cerrar` 7136
`cerrarInbox` 6978 · `cerrarReplay` 8568 · `cerrarSettings` 9529
`cerrarVisor` 10232 · `checkLogin` 3973 · `clavePrimeraVez` 5565
`codecDelVideo` 7821 · `compartirEnlace` 5031 · `comprimirGaps` 8433
`contextoFirebase` 5251 · `coords` 4455 · `copiarEnlaceDelDibujo` 7390
`cuadro` 8117 · `cuadro` 10157 · `daIgual` 6015
`dentroDelLienzo` 4542 · `dentroDelLimiteDeEnvio` 6203 · `denunciar` 5000
`desbloquear` 6348 · `descargar` 7145 · `descargarDataURL` 7162
`descubrir` 72 · `despedirse` 9192 · `diaActual` 3198
`dibujar` 4575 · `dibujarFirma` 7204 · `doLogout` 3982
`empezarTrazo` 4438 · `encuadrar` 3099 · `enlaceInvitacion` 2965
`entrarModoRespuesta` 7025 · `enviarSketchFirestore` 6442 · `esAmistadNueva` 5338
`esc` 2744 · `esconderArranca` 4895 · `esCreador` 5948
`esDark` 3125 · `esIos` 3371 · `estaBloqueado` 6308
`estadoPresencia` 5863 · `estadoUsername` 3526 · `etiquetaDe` 5992
`fallo` 6019 · `fallo` 7126 · `faseDeCuadro` 7976
`fcmDisponible` 3369 · `filaPersona` 5718 · `finalizarLogin` 3895
`firmaDelDibujo` 7384 · `fondoCanvas` 3166 · `fondoDelDibujo` 3157
`formatoCuenta` 6654 · `formatoVideo` 7496 · `genAvatar` 8737
`generarShortCode` 2990 · `getBaseUrl` 2975 · `getPrompts` 4829
`getScaleTransform` 3059 · `grosor` 4480 · `guardarBienvenida` 8862
`guardarBorrador` 3762 · `guardarBorradorPronto` 3757 · `hayCuenta` 3747
`hayReto` 3196 · `identidad` 5973 · `idiomaDelAparato` 2733
`inclinacionDe` 4449 · `iniciarDibujo` 4561 · `iniciarPromptsCanvas` 4956
`iniciarReplay` 8500 · `iniciarReplayInbox` 6987 · `iosSinInstalar` 3296
`limiteAlcanzado` 4523 · `limpiarCanvas` 5044 · `listo` 7116
`loadQR` 9656 · `logRemoteError` 9908 · `loop` 10108
`manejarLoginGoogle` 4188 · `marcarAmistadVista` 5329 · `marcarPresencia` 5901
`marcarSenal` 4298 · `marcarVisto` 6693 · `medirLienzoReplay` 8466
`miniaturaDeTrazos` 6400 · `mostrarApp` 3697 · `mostrarArranca` 4887
`mostrarIdea` 4921 · `mostrarLogin` 3482 · `mostrarPantallaUsername` 3623
`mostrarPrimeraVez` 5576 · `mostrarReto` 4901 · `mostrarVerificacion` 3493
`muxarMP4` 7737 · `normalizarUsername` 3521 · `ocultarPrompt` 4939
`ocultarTodasLasPantallas` 3447 · `onTouch` 7000 · `openPopup` 4670
`paisAproximado` 2982 · `pararDibujo` 4615 · `pedirCuenta` 3799
`perfilDe` 5345 · `pintarAmigosAjustes` 8946 · `pintarBloqueados` 8896
`pintarCajaBienvenida` 8846 · `pintarCarrusel` 6044 · `pintarContadorEnviados` 6736
`pintarCuadroVideo` 7982 · `pintarEnviados` 6743 · `pintarFilaNotif` 3377
`pintarFirmaVideo` 7633 · `pintarFrase` 4840 · `pintarMiIdentidad` 3874
`pintarMotivoCuenta` 3472 · `pintarReto` 3209 · `pintarSenal` 4282
`poner` 7106 · `ponerPunto` 5921 · `posicionarVoladorEnLogin` 8759
`preguntarPorQueSeVa` 9121 · `prepararFirmaVideo` 7598 · `prepararVideo` 7836
`rechazarSolicitud` 5529 · `rectRedondo` 7182 · `recuperarBorrador` 3773
`redibujar` 4759 · `redo` 4747 · `refrescarPuntos` 5879
`refrescarTokenPush` 3306 · `rehacerEscuchaAmistades` 5435 · `renderInbox` 6811
`reproducirLoop` 8520 · `resetPromptTimer` 4950 · `retoDelDia` 3199
`safeUrl` 2751 · `salirModoRespuesta` 7042 · `semanaActual` 3203
`sesionLoBastanteReciente` 9246 · `setupCanvas` 4332 · `showExpired` 10259
`sigueSiendoAmigo` 6375 · `solicitudesPendientes` 5485 · `ssAlert` 8727
`ssConfirm` 8717 · `ssModal` 8654 · `ssPrompt` 8722
`ssPromptLargo` 8731 · `syncDiarioToggle` 9801 · `syncReplayToggle` 9770
`t` 2741 · `textoReto` 3205 · `toast` 8583
`undo` 4732 · `updateThumbSize` 4686 · `videoExacto` 8006
`videoGrabado` 8092 · `vigilarAmistades` 5359 · `vigilarBloqueados` 6185
`vigilarEnviados` 6710 · `vigilarSenal` 4314 · `vigilarUsername` 3584
`volarAlHeader` 8764 · `volverAlLienzo` 3812 · `waitFirebase` 9994
`yaVioLaPrimeraVez` 5570

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 608 | Las 5 funciones de servidor |
| `firestore.rules` | 318 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 36 | `onDocumentCreated` |
| `notifySketchViewed` | 99 | `onDocumentUpdated` |
| `emparejarConCreador` | 185 | `onDocumentCreated` |
| `avisoDiario` | 302 | `onSchedule` |
| `correoBienvenida` | 540 | `onDocumentCreated` |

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
| `test-sin-cuenta.js` | R2 — dibujar sin cuenta. |
| `test-tema.js` | El tema de la APP manda sobre el del sistema? |
| `test-video-exacto.js` | El vídeo que se descarga sale cuadro a cuadro, sin un solo atasco? |
| `test-video-fluidez.js` | El video sale entero y sin saltos? |
| `test-video.js` | Prueba: el video vertical para compartir.     Lo que vigila, que es justo lo que lo haría |
| `test-visor-enlace.js` | El enlace `?view=` — lo que Jose vio al abrir uno de verdad, el 2026-12-01. |

Se ejecutan todas con `./test-todo.sh` (Chromium y WebKit).

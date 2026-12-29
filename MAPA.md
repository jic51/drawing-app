# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-29

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.669 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6125 |
| `identidad` | De dónde sale ese nombre | 6106 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4002 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3186 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7493 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3128 |
| `comprimirGaps` | Acortar las pausas del replay | 8739 |
| `redibujar` | Limpiar + fondo + trazos | 4892 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8772 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6869 |
| `fallo` | Cómo se avisa de un error | 7415 |
| `daIgual` | Errores que de verdad dan igual | 6148 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3890 |
| `muxarMP4` | El MP4 escrito a mano | 8043 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8142 |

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
| 3557–3844 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3845–4116 | R2 — DIBUJAR SIN CUENTA |
| 4117–4403 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4404–4539 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4540–4938 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4939–5126 | SUGERENCIAS SOBRE EL LIENZO |
| 5127–5155 | DENUNCIAR CONTENIDO |
| 5156–5196 | COMPARTIR UN ENLACE |
| 5197–5388 | CARRUSEL DE CONTACTOS |
| 5389–5422 | LAS AMISTADES, EN VIVO |
| 5423–5601 | QUÉ ES «NUEVO» — y por qué cambió |
| 5602–5669 | SOLICITUDES DE AMISTAD |
| 5670–5826 | LA PRIMERA VEZ |
| 5827–5977 | LA VENTANA AL ENTRAR |
| 5978–6069 | QUIÉN ESTÁ CONECTADO |
| 6070–6085 | LA CUENTA DEL CREADOR |
| 6086–6127 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6128–6336 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6337–6427 | ENVIAR → replay automático del propio dibujo |
| 6428–6520 | BLOQUEAR A ALGUIEN |
| 6521–6544 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6545–6727 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6728–6919 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6920–7308 | LA PESTAÑA DE ENVIADOS |
| 7309–7348 | MODO RESPUESTA |
| 7349–7350 | GUARDAR (PNG + VIDEO + SKS) |
| 7351–7362 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7363–7636 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7637–7766 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7767–7949 | VIDEO VERTICAL PARA COMPARTIR |
| 7950–8529 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8530–8563 | FORMATO .SKS — SketchSend Stroke Format |
| 8564–8614 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8615–8715 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8716–8899 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8900–8920 | UTILIDADES |
| 8921–9070 | AVISO FLOTANTE |
| 9071–9144 | TÍTULO VOLADOR — transición animada login → header |
| 9145–9154 | PANEL DE SETTINGS |
| 9155–9403 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9404–9411 | PERFIL DE UN AMIGO |
| 9412–10205 | BORRAR LA CUENTA |
| 10206–10210 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10211–10255 | applySeason(); |
| 10256–10298 | ERROR LOGGING — captura errores de dispositivos reales |
| 10299–10327 | SERVICE WORKER — registro con detección de actualización |
| 10328–10669 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8027 · `_unir` 8021 · `abrir` 7382
`abrirAgregarAmigo` 5246 · `abrirEnviadas` 5891 · `abrirInbox` 7182
`abrirLienzoInvitado` 3947 · `abrirOpinion` 8620 · `abrirPerfilAmigo` 9738
`abrirSettings` 9325 · `abrirSolicitud` 5925 · `abrirTramo` 4682
`aceptarSolicitud` 5651 · `activarNotificaciones` 3377 · `activate` 10018
`actualizarBadge` 6816 · `actualizarBotones` 4788 · `agregarAmigo` 5317
`ajustarReto` 5004 · `amistadesYaVistas` 5458 · `applyLang` 2787
`applySeason` 3255 · `applyTheme` 10078 · `arrancarPresencia` 6042
`arrancarRelojes` 6883 · `aspectoDe` 6569 · `aviso` 8930
`bloquear` 6452 · `borrarCuenta` 9591 · `buildCarousel` 6308
`buscarDestinatario` 3659 · `buscarUid` 3631 · `caducaDe` 6586
`cajaDeTrazos` 3100 · `cajaPrompt` 4964 · `cambiarFrase` 4978
`cambiarPestana` 7008 · `cargarAmigos` 5205 · `cargarBandeja` 6735
`cargarDiario` 10159 · `carruselVistoDesde` 5449 · `cerrar` 7425
`cerrarInbox` 7193 · `cerrarReplay` 8879 · `cerrarSettings` 9866
`cerrarVisor` 10603 · `checkLogin` 4101 · `clavePrimeraVez` 5698
`codecDelVideo` 8127 · `compartirDibujoRecibido` 7225 · `compartirEnlace` 5164
`comprimirGaps` 8739 · `contextoFirebase` 5384 · `coords` 4588
`copiarEnlaceDelDibujo` 7707 · `crearEnlacePublico` 7691 · `cuadro` 8423
`cuadro` 10528 · `daIgual` 6148 · `datosPrivados` 3593
`dentroDelLienzo` 4675 · `dentroDelLimiteDeEnvio` 6343 · `denunciar` 5133
`desbloquear` 6488 · `descargar` 7434 · `descargarDataURL` 7451
`descubrir` 72 · `despedirse` 9517 · `diaActual` 3227
`dibujar` 4708 · `dibujarFirma` 7493 · `doLogout` 4110
`empezarTrazo` 4571 · `encuadrar` 3128 · `enlaceInvitacion` 2994
`entrarModoRespuesta` 7314 · `enviarSketchFirestore` 6636 · `esAmistadNueva` 5471
`esc` 2773 · `esconderArranca` 5028 · `esCreador` 6081
`esDark` 3154 · `esIos` 3402 · `estaBloqueado` 6448
`estadoPresencia` 5996 · `estadoUsername` 3642 · `etiquetaDe` 6125
`fallo` 6152 · `fallo` 7415 · `faseDeCuadro` 8282
`fcmDisponible` 3400 · `filaPersona` 5851 · `finalizarLogin` 4023
`finPantalla` 10643 · `firmaDelDibujo` 7673 · `fondoCanvas` 3195
`fondoDelDibujo` 3186 · `formatoCuenta` 6869 · `formatoVideo` 7802
`genAvatar` 9056 · `generarShortCode` 3019 · `getBaseUrl` 3004
`getPrompts` 4962 · `getScaleTransform` 3088 · `grosor` 4613
`guardarBienvenida` 9181 · `guardarBorrador` 3890 · `guardarBorradorPronto` 3885
`guardarPrivado` 3606 · `hayCuenta` 3875 · `hayReto` 3225
`identidad` 6106 · `idiomaDelAparato` 2762 · `inclinacionDe` 4582
`iniciarDibujo` 4694 · `iniciarPromptsCanvas` 5089 · `iniciarReplay` 8811
`iniciarReplayInbox` 7248 · `iosSinInstalar` 3325 · `limiteAlcanzado` 4656
`limpiarCanvas` 5177 · `listo` 7405 · `loadQR` 10006
`logRemoteError` 10275 · `loop` 10479 · `manejarLoginGoogle` 4321
`marcarAmistadVista` 5462 · `marcarPresencia` 6034 · `marcarSenal` 4431
`marcarVisto` 6908 · `medirLienzoReplay` 8772 · `miniaturaDeTrazos` 6594
`mostrarApp` 3825 · `mostrarArranca` 5020 · `mostrarIdea` 5054
`mostrarLogin` 3513 · `mostrarPantallaUsername` 3734 · `mostrarPrimeraVez` 5709
`mostrarReto` 5034 · `mostrarVerificacion` 3524 · `muxarMP4` 8043
`normalizarUsername` 3552 · `ocultarPrompt` 5072 · `ocultarTodasLasPantallas` 3478
`openPopup` 4803 · `paisAproximado` 3011 · `pararDibujo` 4748
`pedirCuenta` 3927 · `perfilDe` 5478 · `pintarAmigosAjustes` 9270
`pintarBloqueados` 9220 · `pintarCajaBienvenida` 9165 · `pintarCarrusel` 6177
`pintarContadorEnviados` 6951 · `pintarCuadroVideo` 8288 · `pintarEnviados` 6958
`pintarFilaNotif` 3408 · `pintarFirmaVideo` 7939 · `pintarFrase` 4973
`pintarMiIdentidad` 4002 · `pintarMotivoCuenta` 3503 · `pintarReto` 3238
`pintarSenal` 4415 · `poner` 7395 · `ponerPunto` 6054
`posicionarVoladorEnLogin` 9078 · `preguntarPorQueSeVa` 9446 · `prepararFirmaVideo` 7904
`prepararVideo` 8142 · `puedeCompartirse` 7217 · `rechazarSolicitud` 5662
`rectRedondo` 7471 · `recuperarBorrador` 3901 · `redibujar` 4892
`redo` 4880 · `refPrivado` 3589 · `refrescarPuntos` 6012
`refrescarTokenPush` 3335 · `rehacerEscuchaAmistades` 5568 · `renderInbox` 7026
`reproducirLoop` 8831 · `resetPromptTimer` 5083 · `responder` 7277
`retoDelDia` 3228 · `safeUrl` 2780 · `salirModoRespuesta` 7331
`saneaTrazos` 6558 · `semanaActual` 3232 · `sesionLoBastanteReciente` 9571
`setupCanvas` 4465 · `showExpired` 10637 · `showPrivado` 10641
`sigueSiendoAmigo` 6515 · `solicitudesPendientes` 5618 · `ssAlert` 9046
`ssConfirm` 9036 · `ssModal` 8973 · `ssPrompt` 9041
`ssPromptLargo` 9050 · `syncDiarioToggle` 10151 · `syncReplayToggle` 10120
`t` 2770 · `textoReto` 3234 · `toast` 8902
`uidDeApodo` 3610 · `uidPorConsultaVieja` 3623 · `undo` 4865
`updateThumbSize` 4819 · `videoExacto` 8312 · `videoGrabado` 8398
`vigilarAmistades` 5492 · `vigilarBloqueados` 6318 · `vigilarEnviados` 6925
`vigilarSenal` 4447 · `vigilarUsername` 3695 · `volarAlHeader` 9083
`volverAlLienzo` 3940 · `waitFirebase` 10364 · `yaVioLaPrimeraVez` 5703

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 733 | Las 5 funciones de servidor |
| `firestore.rules` | 399 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 90 | `onDocumentCreated` |
| `notifySketchViewed` | 159 | `onDocumentUpdated` |
| `emparejarConCreador` | 245 | `onDocumentCreated` |
| `avisoDiario` | 393 | `onSchedule` |
| `correoBienvenida` | 649 | `onDocumentCreated` |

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

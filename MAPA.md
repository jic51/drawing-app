# MAPA — dónde está cada cosa

> **Generado**, no escrito a mano: `node scripts/hacer-mapa.js`.
> Si no cuadra con el código, es que hay que regenerarlo.
>
> Última generación: 2026-12-29

La app es **un solo archivo a propósito** (`app/sketchsendv14.html`,
10.637 líneas). Este índice es para no tener que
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
| `etiquetaDe` | Cómo se llama una persona (@usuario) | 6123 |
| `identidad` | De dónde sale ese nombre | 6104 |
| `pintarMiIdentidad` | Tu nombre y avatar en la cabecera | 4000 |
| `fondoDelDibujo` | El fondo de un dibujo (se congela al 1er trazo) | 3184 |
| `dibujarFirma` | La firma: la misma en .png y en vídeo | 7475 |
| `encuadrar` | Encajar un dibujo sin recortarlo | 3126 |
| `comprimirGaps` | Acortar las pausas del replay | 8721 |
| `redibujar` | Limpiar + fondo + trazos | 4890 |
| `medirLienzoReplay` | El tamaño del lienzo del replay | 8754 |
| `formatoCuenta` | La cuenta atrás (días, horas, min, seg) | 6851 |
| `fallo` | Cómo se avisa de un error | 7397 |
| `daIgual` | Errores que de verdad dan igual | 6146 |
| `guardarBorrador` | El dibujo que sobrevive a recargar | 3888 |
| `muxarMP4` | El MP4 escrito a mano | 8025 |
| `prepararVideo` | Cuántos cuadros y a qué velocidad | 8124 |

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
| 3264–3471 | FIREBASE CONFIG — reemplaza con tu firebaseConfig real |
| 3472–3537 | AUTENTICACIÓN — Email/contraseña + Google + verificación |
| 3538–3554 | DISPONIBILIDAD DEL @USUARIO EN VIVO |
| 3555–3842 | LO PRIVADO, APARTE. Y LOS APODOS, EN SU PROPIA COLECCIÓN. |
| 3843–4114 | R2 — DIBUJAR SIN CUENTA |
| 4115–4401 | MAGIC LINK — completar inicio de sesión si la URL lo contiene |
| 4402–4537 | CANVAS CON HiDPI — sin pixelación al exportar |
| 4538–4936 | DIBUJO CON PRESIÓN + VELOCIDAD + TIMESTAMPS + STROKEID |
| 4937–5124 | SUGERENCIAS SOBRE EL LIENZO |
| 5125–5153 | DENUNCIAR CONTENIDO |
| 5154–5194 | COMPARTIR UN ENLACE |
| 5195–5386 | CARRUSEL DE CONTACTOS |
| 5387–5420 | LAS AMISTADES, EN VIVO |
| 5421–5599 | QUÉ ES «NUEVO» — y por qué cambió |
| 5600–5667 | SOLICITUDES DE AMISTAD |
| 5668–5824 | LA PRIMERA VEZ |
| 5825–5975 | LA VENTANA AL ENTRAR |
| 5976–6067 | QUIÉN ESTÁ CONECTADO |
| 6068–6083 | LA CUENTA DEL CREADOR |
| 6084–6125 | CÓMO SE LLAMA UNA PERSONA — un solo sitio, una sola regla |
| 6126–6334 | CÓMO SE AVISA DE UN ERROR — también un solo sitio |
| 6335–6425 | ENVIAR → replay automático del propio dibujo |
| 6426–6518 | BLOQUEAR A ALGUIEN |
| 6519–6542 | LO QUE ENVIASTE — y por qué es una miniatura y no el dibujo |
| 6543–6713 | LO QUE LLEGA DE FUERA NO SE CREE SIN MIRARLO |
| 6714–6901 | BANDEJA DE ENTRADA — "Pila de dibujos" |
| 6902–7290 | LA PESTAÑA DE ENVIADOS |
| 7291–7330 | MODO RESPUESTA |
| 7331–7332 | GUARDAR (PNG + VIDEO + SKS) |
| 7333–7344 | guardarBtn.addEventListener('click', () => modalEl.classList.add('open')); |
| 7345–7618 | AVISAR DE QUE ALGO SE ESTÁ DESCARGANDO |
| 7619–7748 | TU PROPIO ENLACE — compartir un dibujo con quien quieras |
| 7749–7931 | VIDEO VERTICAL PARA COMPARTIR |
| 7932–8511 | EL VIDEO SE CALCULA, NO SE GRABA |
| 8512–8545 | FORMATO .SKS — SketchSend Stroke Format |
| 8546–8596 | COMPARTIR EN LA GALERÍA PÚBLICA |
| 8597–8697 | OPINIÓN DEL USUARIO → landing_testimonials |
| 8698–8881 | MOTOR DE REPLAY EN TIEMPO REAL |
| 8882–8902 | UTILIDADES |
| 8903–9052 | AVISO FLOTANTE |
| 9053–9126 | TÍTULO VOLADOR — transición animada login → header |
| 9127–9136 | PANEL DE SETTINGS |
| 9137–9385 | GUARDAR EL DIBUJO DE BIENVENIDA (solo @jose) |
| 9386–9393 | PERFIL DE UN AMIGO |
| 9394–10187 | BORRAR LA CUENTA |
| 10188–10192 | INICIALIZACIÓN — directa, sin DOMContentLoaded |
| 10193–10237 | applySeason(); |
| 10238–10280 | ERROR LOGGING — captura errores de dispositivos reales |
| 10281–10309 | SERVICE WORKER — registro con detección de actualización |
| 10310–10637 | VIEWER PÚBLICO — ?view=SKETCHID |

---

## Todas las funciones, por orden alfabético

`_caja` 8009 · `_unir` 8003 · `abrir` 7364
`abrirAgregarAmigo` 5244 · `abrirEnviadas` 5889 · `abrirInbox` 7164
`abrirLienzoInvitado` 3945 · `abrirOpinion` 8602 · `abrirPerfilAmigo` 9720
`abrirSettings` 9307 · `abrirSolicitud` 5923 · `abrirTramo` 4680
`aceptarSolicitud` 5649 · `activarNotificaciones` 3375 · `activate` 10000
`actualizarBadge` 6798 · `actualizarBotones` 4786 · `agregarAmigo` 5315
`ajustarReto` 5002 · `amistadesYaVistas` 5456 · `applyLang` 2785
`applySeason` 3253 · `applyTheme` 10060 · `arrancarPresencia` 6040
`arrancarRelojes` 6865 · `aspectoDe` 6567 · `aviso` 8912
`bloquear` 6450 · `borrarCuenta` 9573 · `buildCarousel` 6306
`buscarDestinatario` 3657 · `buscarUid` 3629 · `caducaDe` 6584
`cajaDeTrazos` 3098 · `cajaPrompt` 4962 · `cambiarFrase` 4976
`cambiarPestana` 6990 · `cargarAmigos` 5203 · `cargarBandeja` 6721
`cargarDiario` 10141 · `carruselVistoDesde` 5447 · `cerrar` 7407
`cerrarInbox` 7175 · `cerrarReplay` 8861 · `cerrarSettings` 9848
`cerrarVisor` 10585 · `checkLogin` 4099 · `clavePrimeraVez` 5696
`codecDelVideo` 8109 · `compartirDibujoRecibido` 7207 · `compartirEnlace` 5162
`comprimirGaps` 8721 · `contextoFirebase` 5382 · `coords` 4586
`copiarEnlaceDelDibujo` 7689 · `crearEnlacePublico` 7673 · `cuadro` 8405
`cuadro` 10510 · `daIgual` 6146 · `datosPrivados` 3591
`dentroDelLienzo` 4673 · `dentroDelLimiteDeEnvio` 6341 · `denunciar` 5131
`desbloquear` 6486 · `descargar` 7416 · `descargarDataURL` 7433
`descubrir` 72 · `despedirse` 9499 · `diaActual` 3225
`dibujar` 4706 · `dibujarFirma` 7475 · `doLogout` 4108
`empezarTrazo` 4569 · `encuadrar` 3126 · `enlaceInvitacion` 2992
`entrarModoRespuesta` 7296 · `enviarSketchFirestore` 6634 · `esAmistadNueva` 5469
`esc` 2771 · `esconderArranca` 5026 · `esCreador` 6079
`esDark` 3152 · `esIos` 3400 · `estaBloqueado` 6446
`estadoPresencia` 5994 · `estadoUsername` 3640 · `etiquetaDe` 6123
`fallo` 6150 · `fallo` 7397 · `faseDeCuadro` 8264
`fcmDisponible` 3398 · `filaPersona` 5849 · `finalizarLogin` 4021
`firmaDelDibujo` 7655 · `fondoCanvas` 3193 · `fondoDelDibujo` 3184
`formatoCuenta` 6851 · `formatoVideo` 7784 · `genAvatar` 9038
`generarShortCode` 3017 · `getBaseUrl` 3002 · `getPrompts` 4960
`getScaleTransform` 3086 · `grosor` 4611 · `guardarBienvenida` 9163
`guardarBorrador` 3888 · `guardarBorradorPronto` 3883 · `guardarPrivado` 3604
`hayCuenta` 3873 · `hayReto` 3223 · `identidad` 6104
`idiomaDelAparato` 2760 · `inclinacionDe` 4580 · `iniciarDibujo` 4692
`iniciarPromptsCanvas` 5087 · `iniciarReplay` 8793 · `iniciarReplayInbox` 7230
`iosSinInstalar` 3323 · `limiteAlcanzado` 4654 · `limpiarCanvas` 5175
`listo` 7387 · `loadQR` 9988 · `logRemoteError` 10257
`loop` 10461 · `manejarLoginGoogle` 4319 · `marcarAmistadVista` 5460
`marcarPresencia` 6032 · `marcarSenal` 4429 · `marcarVisto` 6890
`medirLienzoReplay` 8754 · `miniaturaDeTrazos` 6592 · `mostrarApp` 3823
`mostrarArranca` 5018 · `mostrarIdea` 5052 · `mostrarLogin` 3511
`mostrarPantallaUsername` 3732 · `mostrarPrimeraVez` 5707 · `mostrarReto` 5032
`mostrarVerificacion` 3522 · `muxarMP4` 8025 · `normalizarUsername` 3550
`ocultarPrompt` 5070 · `ocultarTodasLasPantallas` 3476 · `openPopup` 4801
`paisAproximado` 3009 · `pararDibujo` 4746 · `pedirCuenta` 3925
`perfilDe` 5476 · `pintarAmigosAjustes` 9252 · `pintarBloqueados` 9202
`pintarCajaBienvenida` 9147 · `pintarCarrusel` 6175 · `pintarContadorEnviados` 6933
`pintarCuadroVideo` 8270 · `pintarEnviados` 6940 · `pintarFilaNotif` 3406
`pintarFirmaVideo` 7921 · `pintarFrase` 4971 · `pintarMiIdentidad` 4000
`pintarMotivoCuenta` 3501 · `pintarReto` 3236 · `pintarSenal` 4413
`poner` 7377 · `ponerPunto` 6052 · `posicionarVoladorEnLogin` 9060
`preguntarPorQueSeVa` 9428 · `prepararFirmaVideo` 7886 · `prepararVideo` 8124
`puedeCompartirse` 7199 · `rechazarSolicitud` 5660 · `rectRedondo` 7453
`recuperarBorrador` 3899 · `redibujar` 4890 · `redo` 4878
`refPrivado` 3587 · `refrescarPuntos` 6010 · `refrescarTokenPush` 3333
`rehacerEscuchaAmistades` 5566 · `renderInbox` 7008 · `reproducirLoop` 8813
`resetPromptTimer` 5081 · `responder` 7259 · `retoDelDia` 3226
`safeUrl` 2778 · `salirModoRespuesta` 7313 · `saneaTrazos` 6556
`semanaActual` 3230 · `sesionLoBastanteReciente` 9553 · `setupCanvas` 4463
`showExpired` 10612 · `sigueSiendoAmigo` 6513 · `solicitudesPendientes` 5616
`ssAlert` 9028 · `ssConfirm` 9018 · `ssModal` 8955
`ssPrompt` 9023 · `ssPromptLargo` 9032 · `syncDiarioToggle` 10133
`syncReplayToggle` 10102 · `t` 2768 · `textoReto` 3232
`toast` 8884 · `uidDeApodo` 3608 · `uidPorConsultaVieja` 3621
`undo` 4863 · `updateThumbSize` 4817 · `videoExacto` 8294
`videoGrabado` 8380 · `vigilarAmistades` 5490 · `vigilarBloqueados` 6316
`vigilarEnviados` 6907 · `vigilarSenal` 4445 · `vigilarUsername` 3693
`volarAlHeader` 9065 · `volverAlLienzo` 3938 · `waitFirebase` 10346
`yaVioLaPrimeraVez` 5701

---

## Los otros archivos

| Archivo | Líneas | Qué es |
|---|---|---|
| `index.html` | 2153 | La landing |
| `functions/index.js` | 730 | Las 5 funciones de servidor |
| `firestore.rules` | 382 | Quién puede leer y escribir qué |
| `sw.js` / `app/sw.js` | — | Los dos service workers (SW1: hay que unificarlos) |

### Las funciones de servidor

| Función | Línea | Cuándo se dispara |
|---|---|---|
| `sendSketchNotification` | 90 | `onDocumentCreated` |
| `notifySketchViewed` | 159 | `onDocumentUpdated` |
| `emparejarConCreador` | 245 | `onDocumentCreated` |
| `avisoDiario` | 390 | `onSchedule` |
| `correoBienvenida` | 646 | `onDocumentCreated` |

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

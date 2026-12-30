# SketchSend — Backlog

> Este archivo es la fuente de verdad del proyecto.
> Se actualiza en cada sesión de trabajo con Claude.
> Última actualización: 2026-12-30

---

## ✅ HECHO EL 2026-12-30 (tarde) — enviar privado, como WhatsApp

Jose, viéndolo publicado: «el candado debe ir junto al botón de enviar…
pero había pensado que mejor el botón de Send tenga una flecha al lado,
como dos botones unidos, y la flecha da la opción de enviar privado, como
lo hace WhatsApp. ¿Qué piensas?».

**Que es mejor que lo que yo había hecho, y por un motivo concreto:** un
interruptor es un **modo**. Lo enciendes una vez, se queda encendido, y
mañana decide por ti cuando ya no te acuerdas de haberlo tocado. Esto es
una **decisión**, y se toma en el único momento en que se puede tomar bien:
al enviar.

| Qué | Cómo quedó |
|---|---|
| `[ Enviar ✉️ ][ ▲ ]` | Dos botones pegados. Lo normal es un toque; lo privado, dos |
| El menú | Se abre arriba, se cierra tocando fuera o con Escape. Medido: cabe entero a 412 px y a 1200 px |
| La flecha no se desactiva | `enviar()` ya comprueba el dibujo y los destinatarios, así que abrirla sin nada elegido avisa igual que pulsar Enviar. Un estado menos que sincronizar |
| **El sello 🔒 Privado** | En la **bandeja** —para saberlo ANTES de abrirlo, que es cuando sirve— y en **Enviados**, para saber con qué lo mandaste. Una sola función, `selloPrivado()`, usada por las dos listas |
| Lo normal no lleva sello | Marcar lo normal es ruido. El sello solo aparece donde dice algo |

Y se fue el `localStorage` del modo, `pintarCandado`, su gancho en
`applyLang` y el CSS del candado: la idea de Jose no solo es mejor, es
menos código.

---

## ✅ HECHO — las cuatro acciones del panel

Jose eligió empezar por las cuatro. Están, en `panelAccion`:

| Acción | Lo que pide antes | Lo que hace |
|---|---|---|
| **Borrar una cuenta** | Escribir su `@usuario` (o su uid, si no tiene) | Authentication, su documento con lo privado dentro, sus apodos, sus dibujos, sus amistades y sus envíos |
| **Dar y quitar la marca** | Confirmar | `setCustomUserClaims`, conservando las demás |
| **Borrar un dibujo** | Confirmar | Desde la ficha del denunciado, donde ya se ve |
| **Avisar a todos** | Confirmar, viendo el texto | FCM a quien tenga avisos puestos |

Tres cosas que no se pueden saltar, **y están en el servidor**, no en la
página: la marca de administrador antes de leer o tocar nada; el `@usuario`
escrito a mano para borrar; y que no puedas borrarte ni quitarte la marca a
ti mismo. Una comprobación que solo vive en el navegador es un adorno.

Todo queda en `admin_log`, que escribe el servidor y **está cerrado a todo
el mundo desde el navegador, administradores incluidos**. Un registro que el
propio administrador pueda borrar no protege de nada.

`scripts/hacer-admin.js` se queda: es la forma de volver a entrar si alguna
vez te quedas fuera, y pide la clave de servicio.

---

## 🎛️ EL PANEL QUE ACTÚA — lo que queda

Jose: «la idea del panel es tener y hacer todo desde ahí, no tiene sentido
que vea todo pero deba salir de ahí para hacer cosas». Y pidió, además de
las cuatro acciones que eligió: mandar correos de parte de la app, ver los
dibujos, ver actividad en tiempo real, encender y apagar funciones por
persona, y ver y editar la landing. Preguntó si se puede a ese nivel.

**Se puede casi todo. Lo que marca la diferencia no es la dificultad, es
que tres de estas cosas cambian lo que la app le promete a la gente.**

Las cuatro primeras ya están hechas (arriba). Lo que sigue pendiente:

### Lo que es solo trabajo

| Qué | Cómo | Tamaño |
|---|---|---|
| **Mandar correos** | Resend ya está conectado por `correoBienvenida`. Uno a una persona es trivial. A todos NO sin un enlace para darse de baja: un correo que no es transaccional lo necesita por ley, y sin él el dominio acaba en spam | S |
| **Los errores** | `_errors` se escribe desde la app desde hace semanas y **nadie los ha mirado nunca**. Es la lista más barata de añadir y la que más dice | S |
| **Ficha de una persona** | Lo de una fila, pero entero: sus amigos, sus últimos dibujos, cuándo entró | S |
| **El embudo** | Cuántos se registran → cuántos mandan el primero → cuántos tienen un amigo. Dónde se cae la gente | M |
| **Retención** | Cuántos vuelven al día siguiente y a la semana. El único número que dice si la app sirve | M |

### Lo que hay que decidir antes de tocarlo

**1. Ver los dibujos.** Técnicamente es media hora: el panel ya los lee
para contarlos. Pero el visor de la app dice, con estas palabras: *«Este
dibujo es privado. Solo lo pueden ver quien lo envió y quien lo recibió»*.
Un panel que los abra convierte esa frase en mentira. Las salidas honradas:
verlos **solo cuando alguien los denuncia** (que es lo que ya hace), o
cambiar la frase y la política de privacidad. Lo segundo cuesta usuarios.

**2. Actividad en tiempo real.** Sí se puede, con `onSnapshot` y una
excepción para administradores en las reglas. Con 17 personas no cuesta
nada. El problema es el mismo de arriba en versión suave: un hilo en vivo
de «@x le mandó a @y» es vigilancia, aunque no se vean los dibujos. Si se
hace, que sea con **contadores**, no con nombres.

**3. Encender y apagar funciones por persona.** Esta es la más grande y la
más útil: un documento `config/global` que la app lee al arrancar, más
excepciones por `uid`. Da un interruptor de pánico (apagar los envíos si
algo se rompe) y permite probar cosas con cuatro personas antes que con
todas. Es lo que yo pondría primero de todo lo nuevo. Trabajo: L — hay que
decidir **qué** se puede apagar, y la app tiene que aguantar que se apague.

**4. Ver y editar la landing.** A medias, y conviene saber en qué mitad.
- **El texto y los números**: sí, moviéndolos a Firestore y leyéndolos al
  cargar la landing. Titular, subtítulo, el contador.
- **El diseño**: no. La landing es un archivo del repositorio en GitHub
  Pages. Editarla desde el panel sería meter un despliegue dentro de un
  tablero, con un token de GitHub guardado en el servidor. Mucho riesgo
  para algo que se hace mejor en el repositorio.

### Lo que falta en todas ellas

Una acción que borra o manda **no se puede deshacer**. Cada una necesita:
confirmación escribiendo el `@usuario`, un registro de quién hizo qué y
cuándo (`admin_log`), y que la función compruebe la marca **antes** de
nada, como ya hace `panelAdmin`.

---

## 📝 Anotado el 2026-12-30 (noche) — CINCO COSAS DE JOSE, SIN HACER

### 1. El numerito del icono siempre dice «1»

Con 4 mensajes dice 1. Con 0 mensajes dice 1. En la app, el contador de la
bandeja sí marca 4 bien (se ve en su captura), así que **el dato está bien
y lo que falla es el icono**.

Dos candidatos, y hay que **medir cuál antes de tocar nada**:

- **El lanzador de Android.** Muchos no saben pintar un número sobre el
  icono de una app web instalada y ponen un punto, o un «1» fijo, llame
  `setAppBadge(4)` o `setAppBadge(1)`. Si es esto, no hay nada que
  arreglar en el código. **Cómo saberlo:** llamar a `navigator.setAppBadge(7)`
  a mano desde la consola del móvil. Si sigue poniendo 1, es el lanzador.
- **`pendientes` del servidor.** Lo manda `contarPendientes`, que necesita
  un índice compuesto (`to` + `viewed`). Si falta, devuelve 0 y el service
  worker cae al recuento de avisos. **Cómo saberlo:** en los registros de
  la función, ver qué número sale.

Y hay un tercero: cuando no hay ninguno, `clearAppBadge()` se llama al
abrir la app (`app/sketchsendv14.html:7070`). Si el icono sigue con el 1
después de abrir y cerrar, el que no borra es el lanzador.

### 2. El logo saca de la app e invita al navegador — HECHO

El diagnóstico de antes estaba a medias. `target="_blank"` abre el
navegador, sí, pero el problema que veía Jose era otro y peor: **lo que se
abría era la app otra vez, no la landing**.

La raíz reenvía a `/app/` cuando se ve en modo `standalone`, para que el
acceso directo de quien instaló la app antes de la mudanza siga abriendo la
app. Chrome abre los enlaces de una PWA en una pestaña que **hereda ese
modo**, así que la raíz se seguía creyendo instalada y rebotaba. Pedías la
web y te salía la app.

Arreglado con un `?web=1` en los enlaces que salen de la app, que la raíz
respeta (`index.html:35`). El acceso directo de siempre sigue funcionando;
lo vigilan dos casos nuevos en `test-routing.js`.

### 3. Un botón para mandarle a todos, solo para Jose

Un clic y el dibujo va a toda su lista. Solo su cuenta lo ve — ahora que
ser administrador es una marca en la cuenta, es fácil: el botón aparece si
`admin` está puesta.

**Ojo con dos cosas:** son N escrituras, no una (una por persona), y hay
que decir a cuántos va ANTES de mandarlo, no después.

### 4. Las notificaciones no dicen nada

Jose: «todas las notificaciones son iguales y no dicen nada diferente».
Su captura: «SketchSend — Tienes un nuevo dibujo ✏️».

Y es verdad, pero el motivo no es el que parece: **la función SÍ manda el
nombre** (`${fromName} te envió un dibujo ✏️`). Lo que pasa es que el
service worker arma su propio título al agrupar, y el texto que se ve sale
de ahí. Hay que mirar `app/sw.js`, no las funciones.

Lo que quiere:

| | |
|---|---|
| Un dibujo | «@jose te envió un dibujo — ve a verlo» |
| El aviso diario | «Pregunta de hoy: *‹la pregunta›* — corre a dibujarla» |

**Lo segundo lo descartamos en su día y ya no vale el motivo.** Decía que
meter la pregunta obligaría a duplicar las 60 en `functions/`, y eso dejó
de ser cierto: `scripts/preparar-functions.js` ya copia `retos.js` ahí en
cada despliegue. El segundo motivo —«contar la pregunta quita el motivo de
abrir»— sigue siendo discutible, pero es Jose quien decide y la pide.

### 5. Y de paso

Que los avisos lleven el dibujo dentro, o al menos la miniatura. Android lo
admite (`image` en la notificación) y es lo que haría que se abrieran.

---

## ✅ HECHO EL 2026-12-30 — un precipicio en la forma del lienzo

Salió al subir seis píxeles los botones de enviar: en un teléfono de
390×844 el lienzo pasó de 377×623 (cabía) a 378×672 (**se salía 42 px**).

La causa no eran los seis píxeles. El cálculo decía:

```js
w = h * ratio;
if (w > dispW) { w = dispW; h = w / RATIO_ALTO; }
```

Esa rama de rescate recalculaba el alto **sin mirar el alto disponible**,
así que devolvía un lienzo más alto que su hueco. Y la condición que la
disparaba, `w > dispW`, se evalúa justo cuando `w` sale de multiplicar y
dividir por los mismos números: **la decidía un decimal de coma flotante**.
Cualquier cambio de unos píxeles en cualquier parte de la franja podía
cruzar la raya, en cualquier dirección.

Ahora el ancho se recorta antes y el alto se saca de él con la misma
proporción, así que ninguno de los dos puede pasarse y no hay dos ramas que
puedan contradecirse. `test-canvas-ratio.js` lo cazó, en webkit.

---

## ✅ HECHO EL 2026-12-30 — el correo NO se guarda en Firestore

Jose, viendo que a unas cuentas les faltaba el correo y a la suya también:
«no me parece bien que perdamos datos importantes de los usuarios».

**Tenía razón en el fondo, y el código estaba mal.** Al entrar hacía esto:

```js
guardarPrivado(uid, { email }).catch(daIgual(...));   // sin esperar
if (d.email) updates.email = FieldValue.delete();      // y borra igual
```

Copiar y borrar en la misma pasada, sin comprobar que la copia llegó. Si
la escritura al privado fallaba —sin red, un permiso, lo que sea—, el
borrado salía de todos modos. **Así es como se pierden datos**, aunque en
este caso no se perdió ninguno.

**Pero la respuesta correcta no era copiar mejor: era no guardarlo.**
Nadie lee el correo de Firestore. La app enseña el tuyo desde
`auth.currentUser.email` y el correo de bienvenida lo pide a
Authentication, que es donde vive de verdad y de donde no se puede perder.
Tenerlo además en Firestore era una copia de más de un dato personal, en
una app que va de privacidad.

Ahora: la app **no escribe** el correo en ningún sitio y **no borra nada
de refilón al entrar**. Las copias viejas que quedan en documentos
públicos las quita `scripts/mudar-privados.js --limpiar`, que es
explícito, lo corres tú y te dice qué tocó — y solo toca documentos cuyo
privado ya existe.

**Por qué unas cuentas lo tenían y otras no:** el código viejo lo borraba
la primera vez que cada persona entraba después del despliegue. Las que no
habían entrado aún lo conservaban. Nada se perdió: está en Authentication.

---

## 📝 Anotado el 2026-12-30 — LA CACHÉ DE PAGES ES POR URL

Jose, dos veces seguidas: «no se actualiza», «no muestra el candado». Las
dos veces el código estaba bien y publicado. La causa es la misma y conviene
tenerla escrita porque se va a repetir:

**GitHub Pages guarda cada URL por separado, unos 10 minutos.** No guarda
«la app»: guarda `/app/`, `/app/?view=abc` y `/app/?x=1` como tres cosas
distintas. Así que una dirección que abriste ANTES del despliegue te sigue
dando la página vieja aunque otra dirección ya te dé la nueva.

Por eso `?x=1` enseñaba el candado y `?view=noexiste` no: la segunda la
había abierto antes.

**Cómo comprobar de verdad si algo se publicó:** abrir la app con un
parámetro que no hayas usado nunca, `?loquesea=1`. Esa dirección la red de
GitHub no la ha visto, así que no puede darte nada viejo.

El `sw.js` ya pide el HTML con `cache: 'no-store'`, así que esto **no** es
el navegador ni el service worker: es la red de GitHub, por delante.

---

## 📝 Anotado el 2026-12-30 — EL LOGO: UN SOLO ARCOÍRIS, NO DOS

Jose: «el logo aún no me gusta, la animación del arcoíris debe ser una sola
para todos —nombre y lápiz— así como estaba antes de que cambiáramos el
emoji del lápiz».

**Y mirando el código, el motivo es más de fondo de lo que yo creía.** No
es que la medida se desincronice: es que **hoy son dos animaciones
distintas intentando parecer una**, y eso no se puede arreglar afinándolo.

| | Cómo pinta su arcoíris |
|---|---|
| **El nombre** (`.ss-logo`) | `background-clip: text` con `@keyframes mover`, de `0%` a `200%`. En **porcentajes** de su propia caja |
| **El lápiz** (`.ss-lapiz`) | `mask` + `@keyframes ssLapiz`, con `background-position-x` en **píxeles**, calculados midiendo el lápiz contra el logo |

Son dos cajas, dos unidades y dos relojes. `sincronizar()` en `marca.js`
mide y ajusta, pero cualquier cosa que cambie el ancho —la fuente Syne al
terminar de cargar, un cambio de tamaño, otro idioma— los separa otra vez.
Afinar la medida solo hace que tarde más en notarse.

**Antes se veía bien porque solo había UNA animación:** el ✏️ era un
carácter dentro del mismo texto, y los emoji se pintan con su propio color,
así que no competía con nada.

### Lo que lo arregla de verdad

Que el nombre y el lápiz sean **una sola cosa pintada una sola vez**: un
`<svg>` en línea con el texto y el trazo del lápiz dentro, y **un**
`<linearGradient>` animado como relleno de los dos. Entonces no hay nada
que sincronizar, porque no hay dos.

Lo que cuesta: el texto en SVG no se puede seleccionar y hay que fijar la
fuente (o convertir el nombre a trazos). Para un logo las dos cosas son
aceptables.

**Lo que NO haría:** seguir afinando `sincronizar()`. Ya va a los 300, 900,
2000 y 3500 ms, y en `document.fonts.ready`. Si con eso todavía se ve, el
problema no es cuándo se mide.

**Pendiente de decidir contigo** si vale la pena antes que lo demás.

---

## ✅ HECHO EL 2026-12-30 — el candado al enviar, y «compartieron tu dibujo»

Jose: «¿en qué momento hacemos el botón de enviar privado? ¿y los botones
de copiar link dentro cuando se está viendo el dibujo?». Tenía razón en las
dos, y la segunda era un fallo mío: el 🔗 del replay estaba hecho desde el
día 27, pero la entrega 3 lo dejó **sin un solo caso en el que se viera**,
porque todo pasó a ser privado. Construí un botón y tres días después le
quité su única razón de existir.

| Qué | Cómo quedó |
|---|---|
| **El candado**, junto a Enviar | 🔓 por defecto (**decisión de Jose**): quien lo recibe puede compartirlo. 🔒 lo cierra: el dibujo es solo para esa persona y el 🔗 no le sale |
| **Se recuerda tu elección** | El valor por defecto de la app es abierto, pero si TÚ decidiste una vez que lo tuyo va cerrado, volver a preguntártelo en cada dibujo es hacerte repetir una decisión que ya tomaste |
| **Enviados: tres estados** | `sin ver` → `✓ lo vio` → `🔗 lo compartió` |
| **El aviso al móvil** | Cuando alguien saca un enlace público de tu dibujo. Con su interruptor en Ajustes |
| **El icono va SIEMPRE** | Aunque apagues el aviso. Apagar una notificación es no querer que te interrumpan, no renunciar a saberlo |

**Lo que NO se cuenta, y es a propósito: «lo descargó».** Solo se puede
saber que pulsó un botón, no que exista un archivo — y puede hacer una
captura sin pulsar nada. Decir «nadie lo descargó» sería mentir. Es el
mismo problema que el «se ve dónde dudó» que Jose ya corrigió una vez: un
aviso que insinúa una vigilancia que no existe es peor que no tener
ninguno.

**Y no es una medalla, es consentimiento.** Si alguien coge el dibujo que le
mandaste y lo hace público, tienes que enterarte. Eso justifica el aviso
mucho mejor que la curiosidad.

De paso, los dos interruptores de Ajustes —el diario y este— pasaron a
compartir código: eran las mismas cuarenta líneas con otro nombre de campo.

---

## ✅ HECHO EL 2026-12-30 — S8, y la mitad de S9

### S8 — el contador de la landing

La regla vieja limitaba QUÉ campos se escribían, pero no con qué valores:
cualquiera con cuenta podía dejar la landing diciendo el número que le
diera la gana. Limitar valores desde una regla es incómodo de verdad, así
que ahora **el navegador no escribe ahí**. `stats` está cerrado a todo el
mundo y lo lleva el servidor:

| | |
|---|---|
| `sketchesSent` | Lo suma `contarEnvio` al crearse el dibujo. No cuenta las copias públicas —copiar un enlace no es mandárselo a nadie— ni el saludo de bienvenida |
| `usuarios` y `zonas` | Los **cuenta** `recontarLanding`, una vez al día, dentro del aviso diario. Va ahí y no en su propia función programada porque cada una es un trabajo de Cloud Scheduler que se paga, y la frecuencia es la misma |

**Y arregla de paso «el contador nunca baja»**, que estaba anotado desde el
7 de diciembre. Sumar de uno en uno no baja cuando alguien borra su cuenta;
contar sí. También quita la necesidad de ir marcando a quién se contó
(`contadoEnStats`), porque contar no necesita memoria.

`test-contadores.js` lo vigila.

### S9 — lo barato está hecho; App Check es decisión tuya

`bajas` **ya exige sesión**. No se pedía «porque el momento es delicado y
un token caducado perdería el motivo», pero eso dejó de ser cierto cuando
se arregló el borrado de cuentas: ahora hay que haber entrado hace menos de
cuatro minutos para borrarla, así que la sesión está viva con seguridad.
Era la última colección que se podía llenar sin tener siquiera cuenta.

Quedan dos que **tienen que** funcionar sin sesión:

| | Por qué sigue abierta |
|---|---|
| `_errors` | La mitad de los fallos que interesan pasan ANTES de entrar. Cerrarla es quedarse ciego justo donde más se ve |
| `landing_emails` | Es el formulario de la landing. Quien se apunta no tiene cuenta todavía: ese es el sentido |

**Lo que de verdad las cierra es App Check, y no lo encendí a propósito.**
Las cuentas, que es lo que importa para decidir:

- Escribir en Firestore cuesta unos **0,18 $ por cada 100.000**. Para que
  alguien te haga un agujero de 18 $ tiene que mandar **diez millones** de
  escrituras. Con 17 usuarios y nadie que te tenga manía, el riesgo real
  hoy es de céntimos.
- Y App Check mal puesto **deja fuera a usuarios de verdad**, que es un
  daño inmediato y seguro a cambio de evitar uno hipotético.

**Cuándo encenderlo:** cuando haya tráfico de verdad, o el día que veas un
pico raro de escrituras en la consola. No antes.

**Cómo, cuando toque** (es media hora, pero el orden importa):

1. Consola de Firebase → App Check → registrar la app web con **reCAPTCHA
   Enterprise**. Te da una clave de sitio.
2. Meterla en `app/sketchsendv14.html` **y en `index.html`** — las dos
   hablan con Firestore; si falta una, esa se queda fuera.
3. Dejarlo en **«sin aplicar» (monitor) una semana**. La consola enseña qué
   porcentaje de peticiones vienen verificadas. Si no llega a ~100%, hay
   usuarios que se quedarían fuera: encontrar por qué antes de seguir.
4. Solo entonces, aplicar. Primero Firestore; Storage después.

---

## 📝 Anotado el 2026-12-29 — EL WIDGET EN LA PANTALLA DEL TELÉFONO

Jose, recordándolo: **era su idea principal en el teléfono.** Un widget en
la pantalla de inicio donde se vean los dibujos que te llegaron y se pueda
dibujar ahí mismo; doble toque abre la app entera para mover cosas, cambiar
de pincel o entrar en Ajustes.

**No está olvidado y no es una tontería: es la mejor idea de producto que
hay en esta lista.** Un dibujo que se ve sin abrir nada es exactamente lo
que la app quiere ser.

### Pero hoy no se puede hacer, y el motivo es importante

SketchSend es una web. Los widgets de la pantalla de inicio **no existen
para una web**, en ninguno de los dos sistemas:

| | Qué hace falta |
|---|---|
| **iPhone / iPad** | WidgetKit, que es código Swift dentro de una app nativa publicada en la App Store. Una web guardada en la pantalla de inicio no puede tener widget, por mucho que sea una PWA |
| **Android** | App Widgets, que es código Kotlin dentro de una app nativa. Igual |

No es un permiso que falte ni una API nueva que esté por llegar: es que el
widget lo dibuja el sistema operativo, no el navegador.

### Lo que sí se puede hacer hoy, y es barato

| | Qué |
|---|---|
| **Accesos directos** | `shortcuts` en el manifiesto: mantienes pulsado el icono y sale «Dibujar la de hoy» o «Ver la bandeja». Es un menú, no un widget, pero quita un toque y se nota |
| **El número en el icono** | Ya está hecho |

### Y lo que haría falta para el widget de verdad

Una app nativa fina que envuelva la web (un WebView) **más** el widget
escrito aparte en nativo, porque el widget no puede enseñar una web: tiene
que pintar él. O sea, para el widget hay que escribir dos veces el dibujo —
una en Canvas para la web y otra en nativo para el widget.

Eso es un proyecto, no una tarea. Cuándo tiene sentido: cuando haya gente
suficiente para que la App Store valga la pena. Antes, no.

**Decisión pendiente de Jose.** Mientras tanto, los accesos directos.

---

## ✅ HECHO EL 2026-12-29 — Entrega 3: lo que mandas es para esa persona

Hasta ahora `allow get: if true` sobre `sketches`: con el id bastaba. Y el
id lo tiene el destinatario, así que se escapa solo — se pega en un chat,
se queda en un historial, se comparte sin pensar. «Lo que mandas es para
esa persona» era una costumbre, no una regla.

| Qué | Cómo quedó |
|---|---|
| **Lo que envías a alguien** | Nace `privado: true`. Solo lo abren quien lo mandó y quien lo recibió |
| **Lo público** | Sigue público, **a propósito**: Guardar → Copiar enlace, y el botón de compartir del replay, crean una copia SIN la marca. Un mensaje es privado; publicar es algo que haces tú |
| **El dibujo de bienvenida** | También privado: es un saludo, no algo publicado |
| **El botón 🔗 del replay** | Se apaga solo en un dibujo privado. `puedeCompartirse` ya estaba puesto desde el día 27 |
| **El visor** | Pantalla propia: «este dibujo es privado», no «caducado» ni un error genérico. Decirlo no filtra nada —quien tiene el enlace ya sabe que había algo— y es la diferencia entre entender y no entender |
| **Los dibujos de antes** | No llevan el campo, así que se siguen abriendo. Publicar la regla **no rompe ningún enlace** que ande por ahí, y volver atrás es cambiar una línea por `if true` |

**Corregido el 2026-12-30:** lo lancé sin interruptor y eso dejó el botón
🔗 del replay sin un solo caso en el que se viera —todo era privado, así
que `puedeCompartirse` siempre decía que no—. Construí el botón el día 27 y
le quité su único caso de uso tres días después. El candado es lo que lo
devuelve a la vida. Ver abajo.

`test-privacidad-dibujos.js` lo vigila: tiene la regla escrita en
JavaScript, así que atrapa que alguien le dé la vuelta a la condición.

---

## ✅ HECHO EL 2026-12-29 — S1 y S3: lo privado aparte, el @usuario único

**S1 y S3 eran el mismo trabajo**, y por eso van juntos aunque en la lista
estaban separados.

S1 no se podía arreglar cerrando `users` sin más, porque la app necesita
leer el perfil de gente que todavía NO es amiga tuya: es como se busca a
alguien por su @usuario. Esa búsqueda era justo lo que obligaba a dejar la
puerta abierta. Sacarla a su propia colección la cierra — y de paso hace
que el @usuario sea único de verdad, que es S3.

| Dónde vive ahora qué | |
|---|---|
| `users/{uid}` | Lo que se puede enseñar: @usuario, nombre, foto, última conexión. `get` con sesión, `list` **cerrado** |
| `users/{uid}/privado/datos` | Correo, token de avisos, bloqueados, preferencia del aviso diario. Solo su dueño |
| `apodos/{clave}` | La clave → el uid, y nada más. @usuario en minúsculas, código en MAYÚSCULAS: no pueden chocar |

- **Todas las lecturas caen al documento de siempre** si el privado aún no
  existe, así que la app funciona igual antes y después de la mudanza.
- El **servidor** lee el privado (va con permisos de administrador). El
  aviso diario usa `collectionGroup('privado')` y ya no recorre `users`.
- El **correo de bienvenida** pide el correo a Authentication, no al
  documento: la función salta al crearse `users/{uid}` y el privado se
  escribe un instante después — leerlo de ahí sería una carrera que a veces
  se pierde, y perderla es no mandar el correo.
- Tomar un @usuario **es una escritura**, no una pregunta. Antes se
  consultaba y luego se escribía, con dos huecos: otra persona entre medias,
  y cualquiera llamando a la API, donde la comprobación del navegador no
  comprueba nada.
- Borrar la cuenta se lleva **también** el privado y los apodos. Borrar
  `users/{uid}` no se lleva lo de dentro ni lo de `apodos`.

`test-privados.js` lo vigila.

### El orden importa — no publiques las reglas antes de la mudanza

1. `git merge` y publicar la app (lee de los dos sitios: no rompe nada).
2. `firebase deploy --only functions`.
3. `node scripts/mudar-privados.js --clave <...>` — **ensayo**, no escribe.
4. Lo mismo con `--hazlo`.
5. `firebase deploy --only firestore:rules`.
6. Días después, con todo funcionando: `--limpiar --hazlo` quita los campos
   viejos del documento público.

Si se publican las reglas antes del paso 4, las cuentas que aún no tengan
apodo no se podrán encontrar por @usuario: `list` ya está cerrado.

**Lo que queda sin mover:** `usernameHistory` sigue en el documento público.
Permite enlazar un nombre viejo con el de ahora. Es menor y no urgía, pero
está anotado.

---

## ✅ HECHO EL 2026-12-27 — los botones dentro del replay (R-a)

Jose: «no hay botón de compartir un mensaje que me llegó, ¿quedamos en que
no lo haríamos?». No: era **la otra mitad de la entrega 2**. Al quitar el
enlace de las tarjetas (F1) y no poner nada dentro, un dibujo recibido se
quedó diez días sin ninguna forma de compartirse. Error mío por partir la
entrega.

Y había un motivo por el que las dos piezas iban juntas: el replay no tenía
ni un botón, y **cualquier toque lo cerraba Y borraba el dibujo**. Un botón
de compartir ahí dentro se habría borrado el dibujo antes de compartirlo.

| Qué | Cómo quedó |
|---|---|
| **R-a** | Un toque en un botón ya no cuenta como «tocar la pantalla». El escuchador se quita en `cerrarReplay`, no con `once`: con `once` lo gastaba el primer botón y después tocar el dibujo ya no respondía |
| **🔗 Compartir** | Hace una **copia pública** y comparte esa. No reparte el id de tu bandeja —que se borra al responder, así que el enlace moriría en dos segundos, y además es la puerta de tu dibujo privado— |
| **El crédito** | La copia lleva el nombre de **quien dibujó**, no el tuyo. `from` eres tú porque lo exigen las reglas; `fromName` es suyo |
| **✕ Cerrar** | Mirar un dibujo y quedártelo. Antes no se podía: un toque y desaparecía |
| **La pista** | «Toca el dibujo para responder». Con una ✕ a la vista, nadie adivina que el resto de la pantalla hace algo |
| **`crearEnlacePublico()`** | Un solo sitio, que usan el botón de Guardar y el del replay |

`test-replay-botones.js` lo vigila. El interruptor para la entrega 3 ya
está puesto: `puedeCompartirse(msg)`, un solo sitio que tocar cuando
existan los dibujos privados.

---

## ✅ HECHO EL 2026-12-17 — lo que se podía arreglar sin tocar las reglas

De la revisión de abajo, todo lo que no necesitaba publicar reglas nuevas ni
una decisión tuya. `test-seguridad.js` lo vigila: si algo de esto se
deshace, la prueba lo dice.

| # | Qué se hizo |
|---|---|
| **S2** | El nombre del aviso push sale de `users/{from}`, no del documento del dibujo. Una sola función, `nombreDeVerdad()`, que usan los dos avisos |
| **S5** | Tope en `_errors`: el mismo error no se repite nunca y como mucho 20 distintos por sesión |
| **S7** | Los dibujos nuevos llevan `duraMs` y la caducidad se calcula sobre `createdAt`, que es hora de servidor. Los viejos siguen con su `expiresAt`: no se rompe nada |
| **F1** | Fuera el enlace público de las tarjetas de la bandeja (**entrega 2 de 3**, la mitad que no necesita reglas) |
| **F2** | `saneaTrazos()` y `aspectoDe()`: lo que llega de fuera se mira antes de pintarlo. Ya no hay pantalla en blanco |
| **—** | **El dibujo de bienvenida deja copia en tu bandeja de salida.** Lo pidió Jose: era el único dibujo que no se podía seguir, porque lo crea el servidor y el servidor no pasaba por `enviados` |

**Tres pruebas que estaban rojas y no era culpa de la app:**

| Prueba | Qué pasaba |
|---|---|
| `test-tema.js` | Leía el color del botón a mitad de la transición de 0,2 s, así que veía siempre el color anterior y acusaba a la app del fallo del iPad que ya estaba arreglado |
| `test-logo-consistency.js` | Buscaba el logo como `SketchSend ✏️`, y el lápiz dejó de ser el emoji cuando pasó a ser el SVG de `marca.js` |
| `test-sin-cuenta.js` | Exigía que el borrador se consumiera al recuperarlo y que «empieza a dibujar» viviera debajo de la pregunta. Las dos cosas se cambiaron a propósito después |

### Falta de aquí, y necesita algo tuyo

- **S6**: `ADMIN_UID()`. La fila en Enviados **sí se va a crear** —la función
  va con permisos de administrador y lee `config/bienvenida` igual—, pero
  saldrá **sin miniatura** hasta que puedas volver a guardar la bienvenida
  desde Ajustes, y eso sí necesita tu uid en las reglas. El estado
  («visto» / «sin ver») se ve desde el primer día.
- **Desplegar**: `firebase deploy --only functions` (S2 y la bienvenida) y
  `--only firestore:rules` (lo de `bajas`, que sigue pendiente de antes).

---

## 🔴 REVISIÓN DE SEGURIDAD Y DE DATOS (2026-12-15)

Repaso de `firestore.rules`, del camino de envío, del visor `?view=` y de
`functions/index.js`. Lo que NO salió: no hay XSS —todo lo que se pinta pasa
por `esc()` o por `textContent`, y `safeUrl()` filtra `javascript:`—, no hay
`eval` ni `innerHTML` con datos sin escapar, y el tamaño del dibujo está bien
acotado (6.000 trazos ≈ 660 KB medidos contra el tope de 879 KB de la regla).

Lo que sí salió, con su arreglo:

| # | Qué | Arreglo | Riesgo del arreglo |
|---|-----|---------|--------------------|
| **S1** | **Cualquiera con cuenta lee el documento de TODOS los usuarios.** `users: allow read: if request.auth != null`. Una cuenta nueva y una consulta = el correo, el token de avisos y la lista de bloqueados de las 17 personas | `get` solo para ti y para tus amigos; `list` cerrado; sacar `email` y `fcmToken` a un subdocumento privado | **Alto.** La búsqueda de @usuario y el caché de amigos leen `users`. Hay que rehacer la búsqueda antes de cerrar la lectura |
| **S2** | **El servidor se fía del nombre que manda el cliente.** `fromName` lo escribe quien envía, y `sendSketchNotification` lo mete tal cual en el título del aviso push (`functions/index.js:54`). Se puede mandar un dibujo cuyo aviso diga «SketchSend: tu cuenta se va a cerrar, entra aquí» | La función lee `users/{from}.username` y nunca mira `fromName` | Ninguno. ~10 líneas en el servidor |
| **S3** | **El @usuario único solo se comprueba en el navegador.** Las reglas dejan escribir cualquier cosa en tu propio documento, así que por la API se puede tomar `@jose`. Y `emparejarConCreador` identifica al creador POR EL NOMBRE (`functions/index.js:190`), así que suplantarlo también rompe el saludo de bienvenida | Colección `usernames/{nombre}` con el uid dentro y `create` solo si no existe. Es el patrón estándar | Medio. Hay que migrar los 17 que ya existen |
| **S4** | **E1, pero peor de lo que estaba anotado.** Enviar no exige amistad Y `users` es legible: una cuenta nueva saca todos los uid y le manda un dibujo a cada persona de la app. Deja de ser «una condición de Jose» y pasa a ser la vía de acoso que está abierta hoy | Ya hay plan de 5 pasos abajo (§ E1). Se vuelve más urgente si S1 se arregla después | Ver § E1 |
| **S5** | **`_errors` sin tope y sin sesión.** `window.onerror` escribe un documento por error, sin límite y sin agrupar iguales. Un error dentro de un bucle de dibujo escribe miles de documentos en minutos — eso es factura. Y la regla permite crear sin sesión, así que también desde fuera | Tope por sesión (20) y no repetir el mismo `msg`+`context` | Ninguno |
| **S6** | **`ADMIN_UID()` sigue siendo `PON_AQUI_TU_UID`.** Si eso es lo que está publicado, `config/*` está cerrado a TODO el mundo: el dibujo de bienvenida no se puede guardar desde Ajustes y `admin.html` no puede leer denuncias | Poner el uid | Ninguno. **Primero comprobar qué hay publicado de verdad** |
| **S7** | **`expiresAt` lo pone el reloj de quien envía** (`createdAt` sí es del servidor). Un móvil con la hora atrasada manda dibujos ya caducados: quien envía ve «enviado», quien recibe no ve nada, y no queda ni un error. Al revés, permite poner la caducidad en el año 3000 y que el dibujo no se borre nunca | Calcular `expiresAt` en una función al crear, o derivarlo de `createdAt + 24h` al leer | Bajo |
| **S8** | **`stats/global` lo puede dejar cualquiera en el número que quiera.** La regla limita los nombres de los campos, no los valores | Mover el contador a una función, o asumir que es decorativo y dejar de enseñarlo como dato | Ninguno |
| **S9** | **`landing_emails` y `bajas` se escriben sin sesión y sin tope de cantidad.** Nadie se lleva nada —no se pueden leer—, pero se pueden llenar, y escribir cuesta dinero | App Check, que es lo que resuelve S5 y S9 de una vez | Medio: App Check mal puesto deja fuera a usuarios de verdad |

### Fallos de datos (no son seguridad, pero rompen)

| # | Qué | Nota |
|---|-----|------|
| **F1** | **El enlace público está impreso en cada tarjeta de la bandeja** (`app/sketchsendv14.html:6884`). Un dibujo privado recibido ya trae su enlace abierto, a la vista, antes de abrirlo | Es exactamente la entrega 2 de 3. Confirma que va antes que la 3 |
| **F2** | **No se valida NADA de lo que llega.** No existe un `sanearTrazos()`. `(d.strokes \|\| []).find(...)` revienta si `strokes` no es un array, y `origW/origH` sin comprobar dan `Infinity` o `NaN` al medir el lienzo. Resultado: pantalla en blanco, no «caducado» | Una función de saneado en la entrada del visor y de la bandeja. Arregla la causa de varias cosas a la vez |
| **F3** | **`REDDIT.md` está desfasado y eso frena el crecimiento.** Dice «no publiques en r/InternetIsBeautiful hasta tener modo invitado» — y el modo invitado está hecho desde el **2026-12-02**. También habla de `MediaRecorder`, que ya no es lo que hace el vídeo | El mejor sitio para publicar lleva 13 días desbloqueado sin que el plan lo diga |

---

## ✅ DECIDIDO EL 2026-11-18 — PARA QUÉ ES LA APP

Era el problema más grande que había (R1: el amigo de Jose preguntó TRES
veces «¿para quién es?»). Jose eligió:

> **Cada día hay una pregunta. La dibujas en 30 segundos y se la mandas a tu
> gente. Ellos te ven dibujarla. Mañana desaparece.**

### Lo que ya cambió

| | |
|---|---|
| El reto pasa de **semanal a diario** | Y de 20 preguntas a **60**, para que no se repita cada tres semanas |
| El día es el **local**, no el UTC | «Hoy» tiene que cambiar a TU medianoche. Con UTC cambiaría a las 7 de la tarde en RD |
| **«Reto de la semana»** → **«Hoy: dibuja …»** | En la app, en el badge y en el título |
| La bandeja vacía deja de informar de la nada | De «no tienes dibujos nuevos» a «dibuja la pregunta de hoy y mándasela a alguien» |
| Sin amigos deja de ser un muro | De «comparte tu enlace» a «con una sola persona ya funciona» |
| El titular de la landing | De «cada mensaje es un dibujo» —que no dice para qué sirve— a la frase de arriba |
| El texto de Reddit | Abre con la pregunta del día, y pregunta si es motivo suficiente para volver |

`test-pregunta-diaria.js` vigila que no se deshaga: el ritmo diario, que se
vea al abrir, los textos vacíos y el titular de la landing.

### Lo que falta de esta decisión

| # | Qué | Nota |
|---|-----|------|
| **D1** | **La landing no enseña la pregunta de HOY** | Sería lo más convincente: entras y ves la de hoy ya puesta. No lo hice porque obligaría a duplicar las 60 preguntas en la landing y en la app, que es justo el tipo de cosa que acabamos de quitar de en medio. Lo correcto es sacarlas a un archivo que carguen las dos, y eso rompe que la app sea un solo archivo. **Decisión pendiente** |
| **D2** | **La bandeja no agrupa por día** | Era M2. Ahora encaja mucho mejor: «las respuestas de hoy» |
| **D3** | **Un aviso diario cuando sale la pregunta nueva** | Es lo que convierte «una app bonita» en «una app a la que vuelves». Pero avisar a diario quema a la gente si la pregunta no es buena: yo lo dejaría para cuando haya señal de que vuelven solos |
| **D4** | **Lo que se aparca a propósito** | La galería pública, el producto para clases (sigue siendo la mejor vía de dinero, pero después), y el video se queda como lo que es: el motor viral, no el producto |

---

## ✅ HECHO EL 2026-11-20 — los bloqueantes de riesgo bajo

| | Qué | Estado |
|---|-----|--------|
| **F-b** | **Bloquear a alguien.** Deshace la amistad, borra lo que te mandó, y las reglas le impiden volver a escribirte O a agregarte. Lista de bloqueados en Ajustes con Desbloquear —bloquear sin poder deshacerlo es una trampa | ✅ |
| **B1** | **Dibujo de bienvenida.** La Cloud Function lo manda a cada cuenta nueva junto con la amistad. **Dura 7 días**, no 24 h. El único dibujo de la app que lleva texto, y a propósito: una presentación necesita decir quién eres, todo lo demás existe para NO escribir | ⬜ **falta que Jose lo dibuje** |
| **N6** | **La presión y la velocidad ya no se pelean.** Quién manda se decide UNA VEZ por trazo; los puntos sin presión reutilizan la última buena en vez de caer a la velocidad. La prueba lo midió: antes saltaba de 6,72 a 4 a 6,72 a 2 dentro del mismo trazo | ✅ |
| **N5** | **Inclinación del Apple Pencil.** tiltX/tiltY ensanchan el trazo hasta un 60%, como el lápiz de lado. Solo afecta al lápiz | ✅ |
| **N1** | **El numerito del icono con la app cerrada.** Ahora el número REAL lo cuenta el servidor y viaja en el aviso; el service worker ya no suma notificaciones sin tocar | ⬜ **falta desplegar funciones** |
| **D2** | **Bandeja agrupada por día.** Hoy / Ayer / Hace N días, contados desde la misma medianoche que la pregunta | ✅ |

**Lo que falta de esto, y no lo puedo hacer yo:**
1. Jose dibuja el saludo y lo guarda (Ajustes → Guardar como bienvenida).
2. `firebase deploy --only functions` — para B1 y N1.
3. Republicar las reglas — para F-b y para `config`.

---

## 📝 Anotado el 2026-11-30 — el borrador

Pedido por Jose:

> **El borrador debe poder agrandarse o achicarse con el grosor del lápiz,
> pero NO debe cambiar por la velocidad, la presión ni el ángulo.**

Y tiene razón en separarlo. Un pincel que adelgaza al ir rápido es
expresivo; un borrador que adelgaza al ir rápido es **un borrador que no
borra lo que apuntaste**. Borrar no es dibujar: es una operación que
quieres que haga exactamente lo mismo cada vez.

Hoy `grosor()` se aplica igual a los dos. Lo que hay que hacer es que
cuando `herramienta === 'borrador'` devuelva `tamBase` y nada más: ni
velocidad, ni presión, ni inclinación. El control del tamaño sigue siendo
el mismo deslizador.

**Un detalle que conviene mirar al hacerlo:** el borrador pinta con el
color del fondo, así que un borrador más gordo que el pincel deja un
rastro visible del tamaño del borrador. Con fondo liso no se nota; si
algún día hay fondos con textura, sí.

---

## 📝 Anotado el 2026-11-30 — unificar los dos service workers (SW1)

`sw.js` (la landing) y `app/sw.js` (la app) son dos copias del mismo
archivo que **se habían separado**: el de la raíz se quedó sin lo de
«vieron tu dibujo» porque los avisos llegan a la app y nadie miró el otro.

Es el mismo fallo que ya tuvimos cuatro veces. El 30 de noviembre se
igualaron a mano, que es un parche. Lo correcto es un solo archivo que los
dos registren.

**Ojo al hacerlo:** el ámbito de un service worker depende de dónde está
el archivo. Uno en la raíz puede servir a `/app/`, pero al revés no. Así
que el que sobrevive es el de la raíz.

---

## 🔴 E1 — la condición que puso Jose

Yo avisé de que migrar las amistades es lo de más riesgo: *«si sale mal, la
gente deja de verse entre sí»*. Jose: **«hay que impedir que eso pase»**.

Eso no es un comentario, es el requisito. **Si el plan no garantiza que
nadie pierde un amigo, no se hace.** Cómo se cumple:

1. **Nada se borra.** Las amistades nuevas se CREAN con el id determinista
   `uidA_uidB`; las viejas se quedan donde están hasta que se compruebe que
   todo el mundo está en las nuevas.
2. **Las reglas van las últimas.** Primero conviven los dos formatos con
   las reglas de ahora —que no rompen nada—, y solo cuando los datos estén
   bien se cierran.
3. **Un informe antes de tocar.** Un script que LEE y enseña qué haría:
   cuántas amistades hay, cuántas migrarían, cuáles son raras (duplicadas,
   con un uid que ya no existe, sin `status`). Jose lo mira antes.
4. **Vuelta atrás escrita.** Si algo sale mal, qué comando deshace qué.
5. **Comprobación después:** el número de amigos de cada persona antes y
   después tiene que ser el mismo. Si uno solo baja, se para.

---

## 📝 Anotado el 2026-12-08 — dos cosas vistas en la app publicada

### 1. Las pantallas de bienvenida no salen al crear una cuenta

Jose mandó un vídeo: crea una cuenta nueva y no aparecen.

**Causa, encontrada:** `ss_primera_vez_v1` vive en `localStorage`, o sea
que la marca es **del navegador, no de la cuenta**. Si en ese navegador ya
se vieron alguna vez —probando, o con una cuenta anterior—, no vuelven a
salir aunque la cuenta sea nueva.

Con un visitante de verdad funciona: llega como invitado (no se le enseñan
ni se marcan, ver R2), se registra, y ahí sí salen. Lo que falla es
exactamente el caso de Jose: **probar varias cuentas en el mismo
navegador**, que es lo que hace él todo el rato.

**Arreglo:** atar la marca a la cuenta en vez de al navegador.
`ss_primera_vez_<uid>`, o mejor un campo en el documento del usuario, que
además la haría valer en todos sus aparatos. Es pequeño.

**Ojo**, esto se cruza con la pregunta que Jose dejó abierta: *«¿es justo
que solo al crear una cuenta se vean los popups y no al abrir la app desde
el principio?»*. Si se decide poner una línea dentro del lienzo para el
invitado, conviene hacer las dos cosas a la vez y no tocar esto dos veces.

### 2. El dibujo de bienvenida no llena el lienzo

Jose: *«el lienzo se ve más grande que cuando yo lo hice (tal vez porque lo
hice antes de ampliarlo) y entonces no ocupa todo el espacio»*.

**Y acertó la causa.** El dibujo guarda el `origW/origH` de cuando se hizo
—cuando el lienzo era 9:16 fijo—. El lienzo de ahora se ensancha hasta 4:5
si hay sitio, así que `encuadrar` mete un 9:16 dentro de un 4:5 y deja
franjas a los lados. No es del dibujo de bienvenida: le pasa a **cualquier
dibujo hecho antes del lienzo ancho**, y también a uno hecho en el teléfono
y visto en el ordenador.

**Las dos salidas, y lo que cuesta cada una:**

| | Qué hace | Qué cuesta |
|---|---|---|
| **Como está** | Encaja la caja declarada del lienzo | Franjas cuando las formas no coinciden |
| **Ajustar a los trazos** | Agranda hasta llenar, usando el rectángulo real de lo dibujado | Un garabato pequeño en una esquina saldría gigante, y se pierde la composición: dónde pusiste las cosas dentro del lienzo ES parte del dibujo |

**Mi opinión:** dejarlo. Las franjas son fidelidad, no un fallo — un dibujo
se ve donde se hizo. Lo que sí haría, si molesta a la vista, es dar al
lienzo del replay la misma forma que el dibujo original en vez de la del
lienzo de ahora: entonces no hay franjas y tampoco se deforma nada. Eso sí
es un arreglo limpio y pequeño.

---

## 📝 Anotado el 2026-12-07 — el contador de la landing nunca baja

Jose: *«la landing cuenta las cuentas una vez cuando se crean pero no las
elimina cuando se borran, eso no es algo malo pero no sé si está bien
dejarlo así»*.

Es verdad: `stats/global` sube con cada cuenta nueva (y se repara sola para
las antiguas con `contadoEnStats`), pero `borrarCuenta` no la baja. Con el
tiempo, el número de la landing es «cuentas creadas alguna vez», no
«cuentas que hay».

**Mi opinión: ahora mismo no lo arreglaría, pero sí le cambiaría el
nombre.** Son dos cosas distintas:

- *Arreglarlo* es fácil (un decremento al borrar) pero **no es fiable**: si
  el decremento falla, el número queda mal para siempre y en sentido
  contrario. Y una cuenta borrada a mano desde la consola tampoco bajaría.
- Lo que de verdad molesta no es el número, es que **diga una cosa y
  cuente otra**. Si la landing dijera «N personas se han unido», sería
  exacto tal como está.

Así que lo barato y honesto es la etiqueta. El contador de verdad —cuántas
cuentas hay vivas— pide contar documentos, y eso cuesta lecturas o una
Cloud Function programada. Con 17 usuarios no compensa; con 2.000, sí.

**Qué hacer cuando toque:** cambiar el texto de la landing a «se han
unido», y si algún día hace falta el número real, un `onSchedule` diario
que cuente `users` y escriba el total.

---

## 📝 Anotado el 2026-12-03 — `functions/package-lock.json` no está versionado

`.gitignore` tiene una regla general `package-lock.json`, así que el de
`functions/` tampoco se guarda. Consecuencias que ya costaron dos
despliegues fallidos:

- Cada máquina tiene su propio lock y nadie lo ve.
- `git stash` no se lo lleva, y `git status` no lo enseña: un lock viejo
  puede sobrevivir a todo y romper el build meses después. Fue exactamente
  lo que pasó — el lock de Windows describía `firebase-admin@14` y
  `firebase-functions@7` mientras `package.json` pedía `^13` y `^6`.
- Cada build en la nube resuelve versiones frescas, así que un minor de
  Google puede romper el despliegue sin que hayamos tocado nada.

**Lo correcto es versionar `functions/package-lock.json`** (una excepción en
`.gitignore`, como ya la hay para `functions/package.json`). No se hizo en
el momento para no meter un conflicto de git mientras Jose estaba a mitad
del despliegue: su lock local es un archivo sin seguir, y git se niega a
sobrescribir uno de esos al hacer checkout.

Cuando se haga: que Jose borre primero su lock local en las dos máquinas, y
entonces se añade al repositorio.

---

## ✅ 2026-12-02 — R2: dibujar sin cuenta

Un amigo de Jose abrió la app, vio que había que registrarse y la cerró:
*«dar tantos clics le dio pereza»*. El camino era: splash de 3 s → login →
Google o correo → elegir nombre → por fin el lienzo. **Cinco pantallas
antes de poder hacer lo único que la app hace.**

Y el peor sitio donde pasaba es el que más importa: el enlace `?view=` es
por donde llega la gente nueva. Veían el dibujo de un amigo, tocaban
«responder», y se encontraban el muro.

### Lo que hay ahora

Sin sesión se abre **el lienzo**. La cuenta se pide **al enviar**, que es la
primera acción que de verdad la necesita —hay que saber quién lo manda y a
quién—. Para entonces ya dibujaron algo, así que registrarse deja de ser un
peaje y pasa a ser el último paso de algo empezado.

### La pieza que lo hace posible

`guardarBorrador`. Sin ella esto sería **peor** que antes: pedir la cuenta
después de dibujar y perder el dibujo por el camino es una estafa.

El enlace mágico del correo **se lleva la página entera**, así que el dibujo
tiene que estar guardado fuera de la memoria. Va a `localStorage` antes de
enseñar el login y vuelve al entrar, venga de donde venga. La prueba lo
comprueba contra ese caso: **recarga el navegador** y confirma que los 25
segmentos siguen ahí.

### Y una salida

Quien llega al login y se arrepiente puede volver al lienzo con su dibujo
intacto. Sin eso, R2 habría cambiado un muro al principio por una trampa en
medio.

### Lo que NO cambia

- Enviar, la bandeja, los amigos y los ajustes siguen exigiendo cuenta.
- **Las reglas de Firestore no cambian ni una línea.** Esto no crea usuarios
  anónimos ni escribe nada: un invitado solo pinta píxeles en su navegador.
- Las tres pantallas de bienvenida ya no salen a un invitado (y además
  tapaban el lienzo: con ellas abiertas no se podía ni dibujar). Salen
  enteras la primera vez que entre de verdad.

### Dos arreglos que salieron de camino

- **Sin Firebase también se dibuja.** `checkLogin()` y la red de seguridad
  de los 5 s enseñaban el login cuando Firebase no estaba listo. Si el
  servidor no está, lo que no se puede hacer es *entrar*; dibujar sí.
- El cambio de idioma pisaba el texto del modo invitado, porque `applyLang`
  reescribía la franja sin saber en qué modo estaba.

Cubierto por `test-sin-cuenta.js`.

---

## ✅ 2026-12-01 (tarde) — el enlace `?view=`, mirándolo de verdad

Jose abrió un enlace suyo en el móvil y en el ordenador y encontró cinco
cosas. Tres eran fallos de verdad.

### La regla del logo: la marca va donde el dibujo viaja SOLO

Jose: *«dentro del link ya hay un logo con animación arriba en la ventana,
entonces poner 2 es mucho, así que la regla es solo un logo; si ya está
arriba el principal, entonces el de dentro del dibujo no va».*

Tiene razón, y me corrige a mí: yo había metido la firma en el enlace
porque él había pedido antes que el enlace y la descarga se parecieran. Era
la conclusión equivocada de una petición correcta.

**La regla buena:** el vídeo acaba en TikTok sin nada alrededor, así que
ahí la marca hace falta. El enlace se abre dentro de una página que ya pone
SketchSend arriba, así que ahí solo le quita sitio al dibujo.

### El idioma no era ninguna de las tres opciones, y era peor

Era *lo que esa persona hubiera elegido alguna vez en la app* y, si nunca
había elegido, **inglés a secas**. O sea que todo el que abría SketchSend
por primera vez lo veía en inglés — y el enlace de un dibujo es justo por
donde llega la gente nueva. Compartiendo en español, se pierden en la
primera pantalla. Ahora manda lo elegido; si no hay nada elegido, el idioma
del aparato de quien abre.

### Dos pestañas y sin vuelta atrás

*«Cuando doy clic en el botón de un link, la página se cambia a la app y
también se abre una página de la app aparte… tampoco podemos ir atrás.»*

El botón hacía `location.href`, una navegación de verdad:

1. La app está instalada y el manifest la declara `standalone`. Android
   captura las navegaciones a una dirección dentro de una app instalada y
   la abre en su propia ventana: de ahí las dos.
2. Esa ventana no tiene botón de atrás — eso *es* `standalone`.

Y no hacía falta: el visor es una capa ENCIMA de la app, en la misma
página. Ahora se quita la capa y se cambia la dirección con `pushState`.

### El dibujo diminuto en el ordenador

El dibujo es vertical y la pantalla apaisada; apilando cabecera, dibujo y
botón, al dibujo le quedaba lo que sobrara. Lo que sobra en una pantalla
ancha es ANCHO. Con el texto en una columna al lado: del ~35% del alto al
**93%**.

De paso, dos defectos vistos al mirarlo: la línea del tiempo salía centrada
mientras el resto iba a la izquierda (dos reglas CSS del mismo peso, ganaba
la de abajo), y al agrupar los textos el botón se subía arriba en el móvil.

Cubierto por `test-visor-enlace.js`.

---

## 📝 Anotado el 2026-12-01 — dos publicadores peleándose

Cada push a `main` dispara DOS despliegues de GitHub Pages: el de
`.github/workflows/deploy.yml` y el automático de Pages. El 2026-12-01 el
primero falló —por un fallo pasajero de GitHub, no del repo: *«Fetching
artifact metadata failed… re-run at a later time»*— y el segundo publicó el
mismo commit sin problema.

No rompe nada, pero **deja una ✗ roja que hace dudar de si se publicó**, y
dos publicadores del mismo commit se pisan. Hay que quedarse con uno. Cuál
depende de cómo esté configurado Pages (por rama o por Actions), y esa
parte de la API no se puede leer desde la caja de pruebas: lo tiene que
mirar Jose en Settings → Pages.

---

## ✅ 2026-12-01 — el vídeo, de una vez por todas

Jose, con un vídeo medido en la mano: *«hay que arreglar eso de una vez por
todas… el vídeo que se descarga debe salir perfecto, cuadro a cuadro,
intacto y listo para ser subido a redes»*. Y preguntaba si la solución era
desactivar los demás botones de la app, dudando él mismo.

**No lo era, y mis dos arreglos anteriores no habían resuelto nada.** Las
tres medidas, sobre vídeos suyos de verdad:

| Vídeo | Atasco | Qué «arreglé» después |
|---|---|---|
| 1º | 687 ms | El reloj acotado (`VIDEO_PASO_MAX`) |
| 2º | 3.300 ms | La firma pre-generada antes de grabar |
| 3º | **3.566 ms** | — *ya tenía los dos arreglos puestos* |

El tercero es el que lo demuestra: con los dos parches aplicados, el bucle
por cuadro hacía tres operaciones y **aun así** se atascó 3,5 s. El atasco
no estaba en nuestro código.

**La causa real:** `captureStream` + `MediaRecorder` graban en TIEMPO REAL.
El codificador mira el reloj de pared; si en ese instante el navegador está
ocupado, ese instante se graba congelado. Por eso desactivar botones no
habría servido —el parón no lo causa nadie tocando la app— y por eso no hay
optimización que lo garantice.

**El arreglo:** `VideoEncoder` (WebCodecs) codifica cuadros sueltos con la
marca de tiempo que le ponemos nosotros, y el MP4 se escribe a mano (~90
líneas, cero librerías). El cuadro 300 dice «segundo 10,0» porque 300/30=10,
no porque el reloj marcara eso. **No hay reloj de pared en la ecuación.**

De regalo: como ya no hay que ir al ritmo del reloj, el bucle suelta el hilo
cada diez cuadros. La barra de progreso se mueve de verdad y tocar la app
mientras exporta no puede estropear nada — lo contrario de desactivar los
botones.

**Comprobado**, no supuesto: `test-video-exacto.js` exporta un vídeo real
bloqueando el hilo 1,2 s a propósito en mitad de la exportación, lo guarda y
lo mide con `ffprobe`. Con el motor nuevo: **cero huecos anormales**. Con el
viejo forzado, el mismo bloqueo sale en el archivo como un cuadro congelado
de 1.234 ms — la misma firma que los 3.566 ms de Jose.

**Reserva:** Firefox viejo y Safari anterior al 16.4 no tienen WebCodecs;
para esos se sigue grabando como antes. Sale con los tropiezos de antes,
pero sale.

### El bucle del logo ya no salta (idea de Jose)

*«Ya que los vídeos en redes se repiten una y otra vez, calculamos todo para
que el logo animado nunca se desfase o salga con cortes»*. Tenía razón: el
ciclo del arcoíris dura 2,5 s y el vídeo duraba lo que durara, así que al
reiniciarse el bucle el arcoíris saltaba.

Lo primero que probé fue alargar el vídeo al siguiente múltiplo de 2,5 s:
malo, añade hasta 2,5 s de dibujo quieto. **Lo que se hizo es estirar el
ciclo**: 1.047 cuadros entre 75 son 13,96 ciclos → se usan 14 ciclos de 74,8
cuadros, y el ciclo pasa de 2.500 ms a 2.493 ms. Nadie distingue eso, el
vídeo no se alarga ni un cuadro, y el bucle cierra exacto por construcción.

### El fondo es parte del dibujo, no del tema

Jose: *«los vídeos salen según el tema que tiene la app, ¿eso está bien? ¿o
debemos estandarizarlo? ¿qué pasa si las personas no quieren el vídeo con el
tema oscuro pero sí la app con ese tema?»*

**Ninguna de las dos, y no es cuestión de gusto: era un bug.** El borrador
no borra — pinta del color del fondo, y ese color queda **guardado dentro
del trazo**. Así que:

- Estandarizar el vídeo a un tema fijo rompería la mitad de los dibujos.
- Seguir el tema de quien mira ya rompía el enlace `?view=`: si Ana dibujaba
  en oscuro y tú abrías su enlace en claro, sus borrados salían como
  rayones oscuros atravesando el dibujo.

Ahora el fondo **se congela con el primer trazo** y de ahí manda él: lienzo,
`.png`, vídeo, replay, miniatura y enlace usan el mismo. Un dibujo se ve
como se dibujó, lo mire quien lo mire.

Eso contesta la pregunta: tema oscuro en la app y vídeo claro se puede,
pero **dibujando en claro**, no cambiando el tema después. Cambiar el fondo
de un dibujo ya hecho no es un ajuste, es repintarlo.

### Y el bug del tema que reportó

*«Al cambiar de tema, si ya hemos dibujado algo, el dibujo desaparece por un
segundo y solo luego de mover algo en la app aparece.»*

`applyTheme` limpiaba el lienzo y pintaba el fondo, y ahí se quedaba: los
trazos no los repintaba nadie. **La duplicación de siempre**: treinta líneas
más arriba, el cambio de tema *del sistema* ya llamaba a `redibujar()`, que
hace las tres cosas. Dos sitios haciendo lo mismo y uno mal. Ahora los dos
llaman al mismo. Cubierto en `test-tema.js`.

---

## 📝 Anotado el 2026-11-30 — el replay de un dibujo recibido

Jose quiere trabajarlo, pero más adelante. Lo acordado, para no volver a
discutirlo desde cero:

| # | Qué | Detalle |
|---|-----|---------|
| **R-a** | **Botones DENTRO del replay** | Copiar enlace, compartir y responder, abajo, **sin tapar el dibujo** (el lienzo se encoge un poco). Hoy no se puede: tocar en CUALQUIER sitio cierra, así que el primer toque cerraría en vez de pulsar |
| **R-b** | **Tocar el dibujo lo REPRODUCE otra vez** | En vez de cerrar. Un toque accidental te da algo en lugar de quitarte lo que estabas viendo, y «verlo otra vez» es justo lo que uno quiere con un replay de cinco segundos. Cerrar pasa a ser la ✕ o tocar fuera |
| **R-c** | **La firma en el replay** | La misma que la imagen y el vídeo. ⚠️ **Con el nombre de QUIEN LO MANDÓ, no el tuyo**: `dibujarFirma` usa `usuario`, que eres tú. Sin ese parámetro firmarías los dibujos de los demás con tu nombre |
| **R-d** | **Envío privado** | Hoy `allow get: if true`: cualquiera con el enlace lo ve. Un envío privado exigiría sesión Y ser el destinatario |

### R-d — lo que NO se puede prometer

**No se puede impedir que alguien copie un dibujo.** Ni en web ni, del
todo, en una app nativa. Para verlo, el dibujo tiene que llegar a su
pantalla; en cuanto está ahí hay captura, grabación de pantalla, o un
móvil apuntando al monitor. Quitar el botón de descargar frena al que no
lo intenta y a nadie más.

Así que la promesa es **«solo @ana puede abrir esto»**, nunca «nadie puede
copiarlo». En algo íntimo, prometer lo segundo y que alguien descubra que
es mentira es peor que no ofrecerlo.

Lo que sí se puede, y es real: exigir ser el destinatario, que el enlace
caduque, quitar el botón de guardar, y poner encima el nombre de quien lo
está mirando (no lo impide, pero hace que una filtración se rastree).

**Y una decisión aparte:** el enlace público de hoy (`?view=`) es el motor
viral —es como los que no tienen cuenta descubren la app—. El envío
privado se añade AL LADO, no lo sustituye.

---

## 📝 Anotado el 2026-11-18, no arreglado todavía

| # | Qué | Por qué no se hizo ahora |
|---|-----|--------------------------|
| **N1** | **El numerito del icono mientras la app está CERRADA** sigue saliendo del service worker, que cuenta avisos del sistema sin tocar y nunca encoge | El arreglo de hoy lo corrige **en cuanto abres la app** (la página sí sabe cuántos dibujos hay sin leer), así que ya no se va a 134. Pero con la app cerrada puede seguir inflándose. El arreglo de verdad es que la Cloud Function mande el número real en el aviso, y eso obliga a desplegar funciones otra vez |
| **N2** | **La firma del video y la de la imagen siguen siendo distintas** | Jose propuso unificarlas y estoy de acuerdo. Falta que decida la posición: arriba a la izquierda en las dos (yo lo prefiero: abajo es donde TikTok pone su propia interfaz), o cada una donde está |
| **N3** | **El logo de la landing que se queda al recargar** | No consigo reproducirlo. La prueba `test-logo-vivo.js` recarga cinco veces y el logo se mueve en todas, splash y cabecera; en el video de Jose también se mueve. Hacen falta tres datos: cuál de los dos logos, si se queda para siempre o arranca solo, y en qué navegador |
| **N4** | **Los emojis de la interfaz** | Roger: «I hate the AI emojis/icons». Hay que cambiarlos por SVG (Lucide). Es trabajo mecánico pero largo, y conviene hacerlo de una vez y no a trozos |
| **N5** | **La inclinación del Apple Pencil** | La presión ya funciona (`e.pressure` con `pointerType === 'pen'`). `tiltX`/`tiltY` no se leen. Safari los da, así que se puede añadir para el efecto «lápiz de lado». Jose lo quiere |

### N6 — 🔴 La presión y la velocidad se pelean por el grosor

Lo encontró Jose probando con el Pencil: *«la presión y la velocidad a veces
se pelean por el control»*.

**Y tiene razón, está en el código.** `grosor()` hace esto:

```
si hay presión real (lápiz)  → manda la presión
si no                        → manda la velocidad
```

El problema es ese **si**: se evalúa en CADA punto del trazo. El Apple
Pencil no reporta presión en todos los eventos —un roce flojo puede dar
`pressure` 0, y los eventos de coalescencia a veces vienen sin ella—, así
que **dentro de un mismo trazo** el grosor salta de un sistema al otro. Un
trazo hecho con una presión constante y la mano moviéndose sale con
escalones.

**Lo que haría:** decidir quién manda **una vez por trazo**, no por punto.
En cuanto un trazo ve una presión de verdad, ese trazo entero va por
presión; los huecos sin presión se rellenan con el último valor bueno en
vez de caer a la velocidad.

**Por qué importa más de lo que parece:** esto es invisible con el dedo y
con el ratón, que es como se prueba siempre. Solo se ve con un lápiz. Y si
algún día esto entra en una clase de arte —que es la vía de monetización
más fuerte—, **lo van a usar todos con lápiz, y es justo lo que un
profesor de dibujo notaría a los diez segundos.** Va antes que la
inclinación: de nada sirve añadir el tilt si el grosor ya da escalones.

---

## 🎯 QUÉ FALTA PARA EL MVP (2026-11-17)

Pregunta de Jose: *«qué más nos falta para que la app sea funcional y esté
lista como MVP»*.

**Funcionar, ya funciona.** Se dibuja, se envía, se reproduce, caduca a las
24 h, hay amigos con solicitudes, avisos, video, imagen, landing, dominio,
reglas y página de moderar. Eso ya es más de lo que tiene mucha app
publicada.

Lo que falta no es funcionalidad: es **lo que hace falta para poder
enseñársela a desconocidos sin que se vuelva en tu contra.**

### 🔴 Bloqueantes de verdad — yo no publicaría sin esto

| # | Qué | Por qué bloquea |
|---|-----|-----------------|
| **E1** | **La amistad no se comprueba al enviar** (solo en el cliente) | Cualquiera con tu uid puede mandarte un dibujo sin ser nada tuyo, saltándose el navegador. En una app de mensajes con desconocidos dentro, eso **no es un detalle**. Pide IDs `uidA_uidB` y migrar los datos vivos |
| ~~F-b~~ | ~~No se puede bloquear a nadie~~ | ✅ **HECHO el 2026-11-20.** Falta republicar las reglas |
| **R1** | **No se sabe para qué es la app** | Roger lo preguntó tres veces. Si no se entiende, nadie se queda, y todo lo demás da igual |
| **R2 / B1** | **Quien llega solo no tiene nada que hacer** | Entras, no tienes amigos, y el lienzo está en blanco. El dibujo de bienvenida (B1) tapa la mitad del agujero; poder dibujar sin cuenta tapa la otra mitad |

### 🟡 Antes de que haya gente de verdad

| # | Qué | Por qué |
|---|-----|---------|
| **M1** | **No ves lo que enviaste** | Mandas un dibujo y desaparece de tu vista. La gente lo da por perdido. Se arregla con una miniatura de ~8 KB por envío |
| **A3** | **Correo de bienvenida** | Jose ya dijo que le importa. Alguien que se registra y no recibe nada no vuelve |
| | **Primera vez** | No hay nada que explique qué hacer. Tres pantallas, o mejor: que el dibujo de bienvenida lo explique solo |

### 🟢 Ya está, no hace falta tocarlo

Borrar tu cuenta, denunciar un dibujo, moderación, caducidad a las 24 h,
privacidad y términos, dos idiomas, instalable como app, avisos en Android
y escritorio, y 42 pruebas automáticas en dos motores.

### Lo que yo haría, en este orden

1. **Decidir R1.** Es gratis, es una decisión, y todo lo demás cambia según
   la respuesta. Una tarde.
2. **B1**, el dibujo de bienvenida. Depende de que Jose lo dibuje.
3. **F-b**, bloquear. Es poco código y quita el riesgo más feo.
4. **E1**, la amistad en las reglas. Es el más laborioso porque toca datos
   vivos, pero es el agujero real.
5. **M1**, lo que enviaste.

Nada de esto es grande. Lo grande es el 1, y no es código.

---

## 🟠 B1 — El dibujo de bienvenida del creador

Pedido por Jose el 2026-11-17: *«al crear una cuenta nueva, yo aparezco como
amigo, pero el usuario no sabe por qué o quién soy; deberíamos enviar un
primer dibujo y un mensaje del creador dando la bienvenida»*.

Tiene razón, y además arregla medio R1: un dibujo esperando en la bandeja
**enseña para qué sirve la app en lugar de explicarlo**. Es lo mejor que
puede pasarle a alguien que entra por primera vez.

**Cómo lo haría (el reparto importa):**

| Pieza | Quién |
|---|---|
| Jose dibuja el saludo UNA vez en la app y le da a un botón nuevo, «Guardar como bienvenida» (visible solo para @jose), que escribe los trazos en `config/bienvenida` | **Jose** |
| `emparejarConCreador` —que ya existe y ya corre al crearse una cuenta— lee ese documento y crea el `sketch` de @jose hacia el nuevo, además de la amistad | Claude |
| El `sketch` lleva un campo `mensaje` de texto, y la bandeja lo pinta debajo del dibujo | Claude |
| Reglas: `config/bienvenida` abierto a lectura, escritura solo para el uid de Jose | Claude |

**Por qué el dibujo lo tiene que hacer él:** es el saludo del creador. Uno
generado por código se nota a la legua y hace justo lo contrario de lo que
se busca.

**Decisión pendiente:** ¿caduca a las 24 h como todos? Yo diría que **no**
para este: es lo único que tiene alguien que acaba de entrar, y que
desaparezca al día siguiente lo deja otra vez con la bandeja vacía.

---

## 🔴 LO QUE DICEN LOS DE FUERA (2026-11-17)

Roger, amigo de Jose, probó la app sin que nadie le dijera qué mirar. Es la
**primera opinión de alguien de fuera** que tenemos. Lo que dijo, separado
en lo que es un hecho y lo que es gusto suyo:

| # | Qué | Tipo | Estado |
|---|-----|------|--------|
| R1 | **«¿Para quién es la app? ¿Chicos? ¿Artistas?»** Lo preguntó **tres veces** en la misma conversación, y también «¿cómo se usaría o quién lo usaría?». No es una duda: es que no se entiende para qué es | 🔴 **El problema más grande que tenemos** | ⬜ Sin resolver |
| R2 | **«Users have to log in»** — dicho por él como «lo único importante que no me gusta» | 🔴 Hecho, y coincide con el análisis de competencia | ⬜ Sin resolver |
| R3 | **«El inglés y el español están todo mezclado»** | 🔴 Hecho, objetivo | ✅ Arreglado 2026-11-17, con prueba |
| R4 | «I hate the AI emojis/icons» | 🟡 Hecho a medias: los emojis del sistema se ven distintos en cada aparato y parecen pegados | ⬜ Anotado (los iconos propios ya estaban aplazados) |
| R5 | «I'd adjust the +Add and text at the bottom» | 🟡 Coincide con que Jose pidió quitar cosas del carrusel | ⬜ Anotado |
| R6 | «No me gusta que el nombre esté animado» | 🟢 Gusto suyo, él mismo lo dice. **Yo no lo cambiaría**: es de lo poco que da personalidad | ⬜ No hacer salvo que lo diga alguien más |
| R7 | «You could easily make an Inktober with this» | 💡 **Idea buena**: el reto semanal ya es eso. Un reto diario en octubre con etiqueta propia | ⬜ Para octubre |

**Lo que le gustó, que también es información:** la sencillez, los retos, el
arcoíris por defecto, que el grosor cambie con la velocidad, dónde están los
iconos, y **que grabe el dibujo en video desde el navegador** («Impressive!»).
Eso último es lo que hay que enseñar primero en cualquier sitio.

### R1 — por qué es lo más urgente

No es un problema de texto en la landing. Es que **la app no tiene una
respuesta**. Hoy sirve para todo y para nada: mandar dibujos a amigos, hacer
retos, compartir en redes, y pronto clases. Cuando alguien entra y no sabe
qué hacer, se va.

Hay que **elegir una** y que todo lo demás venga detrás. Las tres que veo:

| Si es… | Entonces lo primero es | Y sobra |
|---|---|---|
| **Mensajes con amigos** (lo que es hoy) | Que entrar con amigos sea trivial: invitar por WhatsApp, probar sin cuenta | El video para redes |
| **Un reto de dibujo diario** (lo de Roger) | El reto en portada, una galería pública del día, sin necesitar amigos | Que haga falta a quién mandarlo |
| **Una herramienta para clases** (el plan de monetización) | El panel del profesor y los enlaces por alumno | Casi todo lo social |

**Yo elegiría la segunda como puerta de entrada y la primera como lo que
retiene.** El reto resuelve el problema de llegar solo —que es lo que mata a
quien entra hoy— y da un motivo para volver mañana. Pero es una decisión de
Jose, no mía, y hasta que esté tomada todo lo demás se construye a ciegas.

### R2 — el login

Dos señales independientes apuntan a lo mismo: Roger, y el análisis de
competencia (quien llega solo no tiene nada que hacer).

**Lo que yo haría, por orden:**

1. **Dibujar sin cuenta.** Entras, dibujas, y la cuenta solo se pide al
   ENVIAR. Lo que se tarda en pedir es lo que se pierde.
2. **Que el enlace `?view=` lleve a un lienzo**, no a un cartel de registro.
   Quien recibe un dibujo ya está dentro de la idea; es el mejor momento.
3. **Probar sin cuenta antes de publicar en r/InternetIsBeautiful.** Ahí se
   entra, se prueba y se cierra: con login obligatorio, la publicación se
   desperdicia, y solo se puede publicar una vez.

---
>
> **Orden de trabajo acordado (2026-11-04):**
> 1. 🔴 Safari — la app está rota para la mayoría de iPhones
> 2. 🔴 Revisión legal de privacy.html y terms.html
> 3. 🔵 Extraer el motor de dibujo y replay a una librería (ver estrategia al final)
> 4. Rama aparte `claude/mejoras-bandeja`, NO a main: rediseño de bandeja (I28),
>    carrusel, contador de usuarios y países
> 5. Compresión de trazos — en `claude/compresion-trazos`, pendiente de que el
>    usuario la pruebe. Publicar el LECTOR en main antes que el escritor.
> 6. Iconos propios — aplazado, no urgente

> **Orden anterior (histórico):**
> 1. ~~C6: Login flash fix~~ ✅
> 2. ~~C7: OG preview + favicon~~ ✅
> 3. ~~C8: Idioma inglés por defecto~~ ✅
> 4. ~~Toolbar restructure + rainbow emoji~~ ✅
> 5. ~~C4: Modales SketchSend~~ ✅
> 6. ~~I10: MAX_GAP 2s → 500ms~~ ✅
> 7. ~~I11: Feedback instantáneo al enviar + replay toggle~~ ✅
> 8. ~~I8: Google primero en login~~ ✅
> 9. ~~I7: Contexto en viewer público~~ ✅
> 10. ~~I16: UI invitar amigos (link + copy + share)~~ ✅
> 11. I28: Rediseño bandeja de entrada (layout mitad/mitad, reloj rainbow, link, X borrar, perfil al tocar avatar)
> 12. I29: Popup de perfil de usuario (reutilizable)
> 13. I21: Optimistic UI en toda la app
> 14. I22: Lista de amigos incremental (no reescribir todo)
> 15. I24: Viewer público mejorado (canvas adaptable + pulse CTA + perfil clickeable)
> 16. I26: Clic en amigo = perfil, X = eliminar
> 17. I15: Notificación in-app animada al recibir dibujo
> 18. C3: Firestore TTL (requiere acción del usuario en Firebase Console)

---

## ✅ COMPLETADO

| # | Tarea | Notas |
|---|-------|-------|
| 1 | Dibujo en canvas con grosor variable por velocidad | Funciona en iOS y Android |
| 2 | Enviar sketch a amigos por Firestore | Requiere Firestore Rules aplicadas |
| 3 | Replay animado al recibir dibujo | Loop automático, toque para responder |
| 4 | Login Google (popup + redirect iOS Safari) | Anti-ITP con appVisible guard |
| 5 | Login Email magic link (passwordless) | Fix cross-tab con localStorage |
| 6 | QR code para invitar amigos | Auto-generado para cuentas legacy también |
| 7 | Viewer público `?view=SKETCHID` | Sin login, replay en loop, CTA para responder |
| 8 | OG tags para WhatsApp / iMessage preview | og-preview.png 1200x630 |
| 9 | Service Worker — siempre versión nueva | cache: no-store + auto-reload |
| 10 | Remote error logging (_errors en Firestore) | Captura errores de dispositivos reales |
| 11 | XSS corregido (3 críticos, 2 altos) | esc(), safeUrl(), createElement |
| 12 | PWA instalable | manifest.json + SW |
| 13 | i18n Español / Inglés | applyLang() cubre toda la UI |
| 14 | Firestore Security Rules aplicadas | Usuario aplicó en Firebase Console |
| 15 | index.html = versión actual | Antes era sketchsendv14.html |
| 16 | Repo limpio (borrados 27 archivos viejos) | Solo quedan archivos activos |
| 17 | Toolbar reestructurado: colores arriba, herramientas abajo | Rainbow 🌈, blanco, negro + pincel/borrador. Sin selección dual. |
| 18 | Share links limpios (sin sketchsendv14.html) | getBaseUrl() strip filename |
| 19 | Inbox ordenado (más viejos arriba, más nuevos abajo) | sort by receivedAt ascending |
| 20 | Wake Lock API en replay y viewer público | Pantalla no se apaga durante replay |
| 21 | Textos de inbox traducidos a inglés | agoText, empty state, subtitle |

---

## 🔴 CRÍTICO — Bloquea o daña la experiencia principal

| # | Tarea | Detalle | Prioridad |
|---|-------|---------|-----------|
| C1 | **Push notifications (FCM)** | ✅ Cloud Function desplegada. VAPID key configurada. Merge a `main` hecho. FCM token confirmado en Firestore. En iOS Safari solo funciona si la app está instalada como PWA. Verificar que las notificaciones lleguen con un test real entre 2 cuentas. | ✅ Verificar |
| C2 | **Canvas del viewer — probar escalado en más dispositivos** | Un dibujo hecho en desktop puede verse diferente en móvil. Se hizo un fix de aspect ratio pero falta verificar en dispositivos reales. | 🟡 Media |
| C3 | **Limpieza automática de sketches expirados en Firestore** | Los sketches tienen `expiresAt` pero Firestore no los borra — se filtran solo en el cliente. Los documentos expirados se acumulan para siempre en la DB (hay ~44 sketches acumulados). Solución: activar **Firestore TTL** (Time-to-Live) en Firebase Console → campo `expiresAt` como TTL field. Firebase los borra automáticamente. | 🔴 Alta |
| C4 | **`window.prompt()` y `confirm()` nativos → modales SketchSend** | ✅ ssModal/ssConfirm/ssPrompt/ssAlert con blur backdrop, animaciones, botones accent. 4 diálogos reemplazados. | ✅ Hecho |
| C5 | **Bug: Google login popup cierra pero la app no recarga** | ✅ Fix desplegado: fallback manual si `onAuthStateChanged` no dispara. Verificar que funcione. | ✅ Verificar |
| C6 | **Pantalla de login parpadea al recargar la página** | ✅ Splash screen se mantiene hasta que onAuthStateChanged resuelve. Fallback de 3s. Login no parpadea. | ✅ Hecho |
| C7 | **OG preview image incorrecta + favicon faltante** | ✅ OG 1200x630 con logo rainbow + texto inglés. Favicon 512x192 con ✏️ emoji en fondo rainbow. og:title en inglés. | ✅ Hecho |
| C8 | **Idioma principal → inglés, español secundario** | ✅ App en inglés por defecto. Español como opción en Settings. Viewer público en inglés. | ✅ Hecho |

---

## 🟡 IMPORTANTE — Afecta adopción y retención

| # | Tarea | Detalle | Prioridad |
|---|-------|---------|-----------|
| I1 | **Onboarding interactivo (primera vez)** | Solo la primera vez: la app dibuja algo sola en el canvas (una casita con árbol y sol, un perrito corriendo, unos peces, etc.) — algo sencillo y tierno. Mientras se dibuja, aparecen tooltips/mensajes sobre el canvas, los pinceles y colores explicando cómo funciona. El usuario aprende viendo y luego haciendo. Mucho más efectivo que pantallas estáticas. | 🟡 Alta |
| I2 | **Analytics (PostHog o Clarity)** | Sin métricas no sabemos dónde se cae el usuario. PostHog free tier, instalar desde día 1 del lanzamiento. Ver: funnels, session replay, rage clicks. | 🟡 Alta |
| I3 | **Tests E2E automáticos (Playwright)** | Flujos críticos: registro, enviar sketch, recibir y ver replay. Evita regresiones. | 🟡 Media |
| I4 | **Rate limiting / anti-spam** | Un usuario puede spamear la DB con sketches. Limitar: max 20 sketches/hora por usuario. Implementar en Firestore Rules con timestamps. | 🟡 Media |
| I5 | **App Check (reCAPTCHA v3)** | Protege Firebase de bots y abuso. Opcional pero recomendado antes del lanzamiento público. | 🟡 Media |
| I6 | **Agente IA tester — más personas y escenarios** | Primera ronda hecha (Valentina, 23, CDMX). Falta simular: (1) Hombre de 45 años poco técnico, (2) Adolescente de 15 con iPhone, (3) Usuario que llega desde Instagram, (4) Persona que recibe el link pero no conoce al remitente, (5) Usuario que vuelve después de 1 semana. Correr después de cada cambio importante de UX. | 🟡 Media |
| I7 | **Contexto en el viewer público para nuevos usuarios** | ✅ "In SketchSend, messages are drawings. Free. They disappear in 24h." antes del CTA. | ✅ Hecho |
| I8 | **Google primero en login, email como opción secundaria** | ✅ Google con logo SVG como botón principal. Email colapsado bajo `<details>`. | ✅ Hecho |
| I9 | **Correo de invitación sin asunto ni contenido útil** | Cuando alguien invita a un amigo, el correo llega "(sin asunto)" y solo dice "¡Dibujemos juntos en SketchSend! ✏️🌈" sin link ni explicación. Necesita: asunto claro, link a la app, breve explicación de qué es SketchSend. Reportado por 2 usuarios. | 🟡 Alta |
| I10 | **Replay: comprimir tiempo muerto al inicio y reducir MAX_GAP** | ✅ MAX_GAP reducido de 2s a 500ms. El primer trazo ya comenzaba en tRel=0. | ✅ Hecho |
| I11 | **Feedback instantáneo al enviar + replay propio opcional** | ✅ Toast inmediato, envío en background, replay opcional con toggle en Settings (ss_replay_self). | ✅ Hecho |
| I12 | **Simplificar registro: ¿nombre + @usuario + correo es demasiado?** | El correo es para auth, el @usuario es ID público, el nombre es display. Evaluar: eliminar el paso de "nombre" y usar solo @usuario, o auto-generarlo del perfil de Google. Menos pasos = menos abandono. | 🟡 Media |
| I13 | **Indicador verde de "online" en avatares de contactos** | Punto verde en los avatares de amigos que están conectados. Requiere actualizar un campo `lastSeen` en Firestore periódicamente y considerar como "online" si < 5 min. | 🟡 Media |
| I14 | **Diferencias de replay entre desktop y móvil** | El replay se ve diferente en computadora vs teléfono. Revisar escalado, aspect ratio y tamaño del canvas en ambos. Reportado con video. | 🟡 Media |
| I15 | **Notificación in-app animada al recibir un dibujo** | Cuando la app está abierta y llega un sketch, mostrar una notificación in-app con el logo de SketchSend animado (colores moviéndose en loop infinito) y texto: "You got a new sketch from @user1234". Las push notifications del sistema son limitadas (solo ícono estático), pero dentro de la app controlamos el diseño completo. | 🟡 Alta |
| I16 | **UI de invitar amigos: mostrar link visible + botón copiar + botón compartir** | ✅ Fila compacta con URL visible (truncada), botón 📋 copiar, botón 📤 compartir. | ✅ Hecho |
| I17 | **Lista de amigos: cachear en local, no recargar cada vez** | Al abrir Settings, la lista de amigos dice "Cargando..." cada vez aunque ya se cargó antes. Guardar en localStorage y solo consultar Firestore si hubo cambios (o en background). Evita parpadeo y reduce lecturas de Firestore. | 🟡 Media |
| I18 | **Sistema de amistades: ¿aceptar/rechazar solicitud?** | Actualmente cualquiera te agrega como amigo sin tu permiso (y también te elimina sin aviso). Evaluar si necesitamos un sistema de solicitud de amistad con aceptar/rechazar. Riesgo de spam y privacidad si se queda como está. Riesgo de fricción si se agrega aprobación. Analizar trade-offs. | 🟡 Media |
| I19 | **Guardar email del usuario en Firestore** | El documento del usuario no guarda el correo electrónico. Está en Firebase Auth pero no en la colección `users`. Agregarlo al crear/actualizar el perfil para tener datos completos. | 🟡 Alta — hacer ya |
| I20 | **Migrar usuarios legacy: campos faltantes** | Usuarios creados con versiones viejas (ej: antonellaqui) no tienen todos los campos (shortCode, etc.). Al hacer login, verificar y rellenar campos faltantes automáticamente. No dejar atrás a los primeros usuarios. | 🟡 Alta — hacer ya |
| I21 | **Patrón "Optimistic UI" en toda la app** | La app espera la respuesta del servidor antes de actualizar la UI. Debe ser al revés: actualizar la UI inmediatamente (optimistic update), hacer el trabajo en background, y si falla revertir y mostrar error con detalle (qué falló, dónde, por qué). Aplicar en: agregar amigo, eliminar amigo, enviar sketch, cambiar nombre, cambiar username. Entre clic y feedback visual no debe haber más de 100ms. | 🟡 Alta |
| I22 | **Lista de amigos: no reescribir todo al agregar uno** | Al agregar un amigo nuevo, toda la lista se borra y se vuelve a escribir completa (toma segundos). Solo debe verificar diferencias y agregar/quitar lo que cambió. Mismo patrón para cualquier lista en la app. | 🟡 Alta |
| I23 | **Recordatorio push antes de que expire un sketch** | Enviar push notification de recordatorio cuando un sketch no visto está por expirar: "You have 1 sketch from @user — see it before it's gone. X hours left." Requiere Cloud Function programada (Cloud Scheduler). | 🟡 Media |
| I24 | **Viewer público: canvas adaptable + animación CTA + perfil clickeable** | (1) Canvas muy pequeño en desktop — adaptarlo al tamaño de pantalla. (2) Botón "Reply with a drawing" con animación de latido (pulse) cada 4 segundos. (3) "Drawing by @user" debe tener avatar circular antes del nombre, @ antes del nombre, y el nombre es un link. (4) Al dar clic en el nombre se abre una ventana con avatar, @username y botón "Add as friend" (no QR/link). Si no tiene cuenta, lleva al login. Crea loop viral: ver dibujo → curiosidad por usuario → agregar → enviar dibujos. | 🟡 Alta |
| I25 | **Logo completo en viewer y toda la app** | El logo "SketchSend" debe incluir siempre el lápiz con colores arcoíris recorriendo. En el viewer público el logo está incompleto (falta el lápiz). Unificar en toda la app. | 🟡 Alta |
| I26 | **Amigos: clic en nombre = ver perfil, X = eliminar** | Cambiar la interacción de amigos: dar clic en el nombre/contenedor abre ventana de perfil (avatar, @username, QR, link para compartir). Solo la X elimina. Actualmente al dar clic en cualquier parte se pregunta si quieres eliminar. | 🟡 Alta |
| I27 | **Sistema de solicitud de amistad híbrido** | Código/QR = agregar directo (confianza alta, tú diste tu código). Desde perfil público = solicitud que el otro acepta/rechaza (confianza baja, no te conoce). Protege privacidad sin añadir fricción innecesaria entre amigos reales. | 🟡 Media |
| I28 | **Rediseño bandeja de entrada** | Cada mensaje ocupa la mitad de la pantalla. La otra mitad dividida: 1/3 reloj (horas:minutos:segundos con animación rainbow en los números, misma animación del logo — colores en los números no en el fondo) y 2/3 link del viewer (visible, tap para copiar). Botón X al final de cada fila para borrar sin ver. Tocar avatar/nombre → popup perfil del usuario (no abrir el mensaje). Orden: más viejos arriba, más nuevos abajo. | 🟡 Alta |
| I29 | **Popup de perfil de usuario** | Al tocar nombre/avatar de un mensaje o amigo, abrir ventana emergente con: avatar circular, @username, nombre. Botón "Remove friend" (si ya es amigo), botón "Report abuse" (siempre visible). NO necesita "Add friend" aquí porque ya son amigos si están en la bandeja/lista. Reutilizable desde bandeja, viewer público, lista de amigos. | 🟡 Alta |
| I30 | **Botón "Report a bug" en algún lugar de la app** | Permitir a usuarios reportar bugs fácilmente. Podría ser en Settings o en un menú de ayuda. Envía datos útiles: versión, navegador, dispositivo, screenshot opcional. | 🟡 Media |

---

## 🟢 FUTURO — Crecimiento y monetización

| # | Tarea | Detalle | Prioridad |
|---|-------|---------|-----------|
| F1 | **Monetización: planificar y probar SketchSend Premium** | Modelo freemium que agregue valor sin molestar. Ideas: (1) Dibujos permanentes (no se borran), (2) Colores premium + selector libre, (3) Pinceles especiales (acuarela, neón, caligrafía, pixel), (4) Temas de canvas, (5) Stickers/stamps. Buscar el balance: features que el usuario QUIERA pagar, no paywalls molestos. Necesita investigación de precios y A/B testing con PostHog. | 🟡 Media |
| F2 | Foto de perfil | Necesita Firebase Storage (plan Blaze ~$1-5/mes para 100 usuarios) | 🟢 Baja |
| F3 | Colores premium + selector libre | Tienda en-app, modelo freemium | 🟢 Baja |
| F4 | Pinceles especiales (acuarela, neón, caligrafía, pixel) | Tienda en-app | 🟢 Baja |
| F5 | Dibujo colaborativo en tiempo real | Firestore onSnapshot bidireccional, 2 personas dibujando a la vez | 🟢 Planificado |
| F6 | **Estados (stories) + board público** | **Pedido por el usuario 2026-11-10 — anotado, NO construir todavía.** (1) El usuario sube un dibujo a su *estado*, en vez de enviarlo a una persona. (2) Ve los estados de sus amigos en una fila arriba, estilo stories. (3) **Los estados de usuarios Pro de pago son visibles para todos**, no solo para sus amigos — ese es el gancho de pago: alcance, no funciones. (4) Board público donde todos ven los dibujos de todos y pueden dar like. (5) Concursos: el dibujo más votado hasta una fecha gana premios (colores/pinceles gratis). Verificar que solo se pueda votar una vez por dibujo. **Pendiente de decidir antes de construir:** cuánto dura un estado (¿las mismas 24 h?), si se puede responder a un estado con otro dibujo, y sobre todo la moderación — un estado Pro lo ve cualquiera, así que necesita denuncia y retirada rápida antes de abrirlo, no después. Reusa el motor de replay y el `_reports` que ya existen. | 🟢 Planificado |
| F7 | Lanzamiento ProductHunt | Después de push notifications y onboarding | 🟢 Planificado |
| F8 | BetaList / r/alphaandbetausers | Para conseguir early adopters y testers externos | 🟢 Planificado |
| F9 | **Dominio propio** | ✅ `sketch-send.com` comprado el 2026-11-11. En el código ya está en todas partes (metaetiquetas, enlace de la notificación, correo de contacto, CNAME). **Falta el DNS y activarlo en los ajustes del repo** — ver abajo. Los enlaces compartidos no hacía falta tocarlos: se arman con `getBaseUrl()` desde `location.origin` | 🟡 A medias |
| F10 | **Google Play Store (TWA)** | Envolver la PWA en Trusted Web Activity para publicar en Play Store. Mismo código web empaquetado como APK. Costo: $25 una vez. Hacer cuando usuarios pidan "¿por qué no está en la tienda?". Mejora: push al 100%, descubrimiento en tienda. | 🟢 Planificado |
| F11 | **Apple App Store (Capacitor/TWA)** | Wrapper con Capacitor o similar. Costo: $99/año. Apple cobra 30% de pagos in-app. Hacer después de Google Play. Mejora: push nativo en iOS, acceso a contactos, haptics. | 🟢 Planificado |
| F12 | **Landing page pública** | Página que explique qué es SketchSend, cómo funciona, qué datos se recopilan, screenshots/demo animada. Necesaria para tiendas, ProductHunt y credibilidad. | 🟢 Pre-lanzamiento |
| F13 | **Legal: Privacy Policy** | Obligatoria para Google Play, App Store, GDPR. Cubrir: datos recopilados (email, dibujos, FCM token), uso de Firebase/PostHog, retención (24h sketches), derechos del usuario. | 🔴 Pre-lanzamiento |
| F14 | **Legal: Terms of Service** | Protección legal básica. Cubrir: uso aceptable, contenido generado por usuarios, propiedad intelectual, limitación de responsabilidad. | 🔴 Pre-lanzamiento |
| F15 | **Botón "Delete my account"** | Obligatorio por Apple App Store guidelines. Debe eliminar: documento de usuario, friendships, sketches enviados, FCM token, y datos en Firebase Auth. Poner en Settings. | 🔴 Pre-lanzamiento |
| F16 | **Edad mínima (13+ / COPPA compliance)** | Mostrar en Terms of Service y en el registro. Si un usuario indica <13 años, no permitir crear cuenta. COPPA (US) y GDPR-K (EU) lo requieren. | 🔴 Pre-lanzamiento |
| F17 | **Política de devolución** | Necesaria cuando se implemente Premium. Cubrir: reembolsos, cancelación de suscripción, qué pasa con los dibujos permanentes si se cancela. No necesaria hasta que haya pagos. | 🟢 Con Premium |
| F18 | **Mensajes privados (Premium)** | Sketches que solo puede abrir el destinatario. Sin link público, sin viewer. Si alguien intenta abrirlo y no es el destinatario, se bloquea. Requiere verificar auth del usuario contra el campo `to` del sketch. Feature premium de alto valor. | 🟢 Con Premium |
| F19 | **Compartir dibujos recibidos (motor de viralidad)** | Problema actual: solo se puede copiar el link ANTES de abrir el dibujo (cuando no sabes qué es), y al abrirlo no hay opción de compartir. Solo se pueden descargar videos/imágenes de dibujos propios, no de los recibidos. **Solución propuesta (freemium):** FREE: (1) Compartir link del viewer público después de ver el dibujo. (2) Botón "Share" en el viewer con Web Share API. (3) El link compartido muestra el replay + branding "Made with SketchSend" + CTA para descargar. PREMIUM: (4) Descargar video/GIF de dibujos recibidos (sin watermark). (5) Descargar imagen HD. (6) Compartir sin branding de SketchSend. **Referencia de empresas exitosas:** Snapchat: screenshots notifican al sender (genera FOMO y engagement). TikTok: watermark con @usuario en todo video descargado (motor viral #1, cada video compartido es un ad gratuito). BeReal: compartir tu BeReal en Instagram Stories con link de vuelta. Instagram: Stories compartibles con tag del creador. WhatsApp: stickers creados se comparten con pack link. **Estrategia recomendada:** Modelo TikTok — todo dibujo compartido lleva watermark "✏️ SketchSend" + @usuario del creador. Premium quita el watermark. Esto convierte cada share en publicidad gratuita sin molestar al usuario free. | 🟡 Media |

---

## 💡 IDEAS / SUGERENCIAS ANOTADAS

| Idea | Fuente | Estado |
|------|--------|--------|
| Link preview animado en WhatsApp (viewer público) | Implementado Fase 1 | ✅ Hecho |
| OG image con thumbnail real del sketch | Requiere Blaze (Storage) | Fase 2 |
| GIF animado del replay como OG image | Requiere Cloudflare Worker | Fase 3 |
| Posicionamiento: "cuaderno compartido entre 2 personas" en lugar de "mensajería masiva" | Análisis de mercado | Estrategia |
| Lanzar en nicho específico (diseño, arte casual, parejas) antes de ir a todos | Lección de Draw Something / BeReal | Estrategia |
| Estrategia de distribución: PWA → dominio propio → Play Store (TWA) → App Store (Capacitor) | Análisis de mercado | Estrategia — no entrar a tiendas hasta tener tracción. 90% del código se reutiliza. |
| **🔵 PLATAFORMA: abrir las funciones a otros desarrolladores** | La idea fundacional del proyecto: que otras apps usen dibujar, replay, descarga de video/imagen, links públicos y amigos, y paguen por ello. Hoy es imposible porque toda la lógica vive dentro de un único HTML de 4.200 líneas acoplado a la UI y a Firebase. Camino realista: (1) extraer el motor de dibujo y replay a una librería sin UI ni Firebase, con su propia suite de pruebas; (2) publicarla como paquete npm gratuito para crear adopción; (3) encima de ella, un SDK embebible (`<script>` + un div) que cualquiera pega en su web; (4) solo entonces una API de pago con claves, cuotas y facturación, que exige backend propio — Firebase desde el cliente no sirve para esto. Lo que se vende no es el dibujo: es el replay animado y el link que se comparte. Ver nota de estrategia al final de este archivo. | Sesión 2026-11-04 | 🔵 Estratégico |
| **Devolver el botón .SKS cuando tenga destino** | Oculto el 2026-11-10. El formato guarda los trazos en crudo —color, grosor y el momento de cada uno— pero la app no sabe abrirlo de vuelta y nada más lo consume, así que para el usuario era un botón sin destino. El generador sigue en el código: el formato es la base del plan de plataforma (publicar la especificación y un visor abierto). Cuando exista algo que lo lea, se vuelve a mostrar. | Sesión 2026-11-10 | 🟢 Con la plataforma |
| **Video compartible: el lienzo apaideado no cabe en vertical** | Un dibujo hecho en computadora es casi horizontal; metido en un video 9:16 queda una franja fina con dos vacíos enormes. No se arregla con el diseño del video: hay que decidir qué hacer con el dibujo, y las tres salidas cuestan algo — recortarlo pierde partes, encajarlo pequeño se ve mal, rellenar los lados inventa contenido. **Bloquea D1.** Observado por el usuario, no por mí. | Sesión 2026-11-10 | 🔴 Antes del video |
| **Video compartible: ajustes de maqueta** | Sobre la muestra del 2026-11-09: (1) los colores del logo deben moverse, en la muestra salió un fotograma fijo del degradado; (2) quitar el logo de arriba y dejarlo abajo junto a "Hecho con", que repetido es redundante; (3) el @usuario donde está pero alineado a la izquierda. | Sesión 2026-11-10 | 🟡 Con D1 |
| **El lápiz del preview no toma los colores del logo** | En la imagen de los enlaces el lápiz sale amarillo, no con el arcoíris. Causa: ✏️ es un emoji y los emoji se pintan como imagen de color, así que ignoran el `fill` del SVG y nunca toman el gradiente. Solución probada: dibujar el lápiz como trazado vectorial (rect + polígono), que sí acepta `fill="url(#rainbow)"`. **Ojo:** la imagen de preview es un PNG estático, así que los colores podrán ser arcoíris pero NUNCA moverse como en la app — eso requeriría un GIF o video, que WhatsApp no anima en las tarjetas de enlace. | Sesión 2026-11-06 | 🟡 Media |
| **@usuario: comprobar disponibilidad en tiempo real** | Al escribir un @usuario, consultar según se teclea si ya está tomado y mostrar un indicador verde o rojo, como hacen otras apps. Hoy solo se entera al confirmar. Hay que controlar la frecuencia de consultas (esperar ~400 ms tras dejar de teclear) para no disparar lecturas de Firestore con cada letra, y validar también formato y longitud. Debe cubrir tanto el registro como el cambio de @usuario desde Ajustes. | Sesión 2026-11-06 | 🟡 Alta |
| **Notificaciones en iPhone exigen instalar la app** | Desde iOS 16.4 Safari solo entrega notificaciones web si el usuario añadió la app a la pantalla de inicio. En el navegador normal ni siquiera aparece el diálogo de permiso. Hay que detectar iOS sin instalar y explicarlo antes de ofrecer activar notificaciones, o la mayoría del público de iPhone creerá que están rotas. | Sesión 2026-11-06 | 🟡 Alta |
| **Rediseñar el popup de perfil** | Hoy son cuatro botones iguales en fila y no se distingue lo importante de lo destructivo. Cambios pedidos: (1) mostrar el **QR del amigo** ahí mismo para que lo escaneen sin pasos extra; (2) el enlace como **botón de copiar con parte de la URL visible**, no como una acción ciega; (3) **"Eliminar amigo" en rojo y siendo el único botón llamativo**, porque ahora compite con los demás; (4) **quitar "Cancelar"** y cerrar con una ✕ arriba a la derecha o tocando fuera del popup. Nota: `ssModal` solo sabe pintar una fila de botones, así que esto pide un modal propio o ampliar el existente para aceptar contenido libre y cierre por clic fuera. | Sesión 2026-11-09 | 🟡 Alta |
| **Carrusel doble en la galería (dos filas opuestas)** | Los dibujos en dos filas que se mueven en sentidos contrarios: la de arriba hacia la izquierda, la de abajo hacia la derecha. Muestra el doble de contenido y da sensación de volumen. A decidir al implementarlo: si pasar el cursor detiene solo esa fila o las dos (más natural solo esa), y cuántas filas en móvil, donde dos ocupan mucho alto. Umbral: no activarlo hasta tener bastantes dibujos, o una fila quedaría casi vacía. La velocidad actual del carrusel de comentarios es la referencia aprobada. | Sesión 2026-11-06 | 🟡 Media |
| **Galería completa tipo Pinterest** | Página propia con todos los dibujos compartidos, en cuadrícula tipo mosaico, cada uno con su @usuario y su fecha. Tres cosas a resolver antes: (1) **rendimiento** — cada dibujo es un canvas animándose; con cincuenta a la vez el teléfono sufre, así que habría que animar solo los visibles o mostrar una imagen fija hasta pasar el cursor; (2) **el filtro de 24 horas no encaja** con lo que decidimos — los dibujos de galería se conservan indefinidamente, así que "últimas 24 h" saldría vacío casi siempre: mejor "los más recientes" con la fecha a la vista; (3) **moderación** — cada dibujo pasa por aprobación manual, y con volumen eso es trabajo diario, habría que pensar en reglas automáticas o en varios moderadores. | Sesión 2026-11-06 | 🟢 Futuro |
| **El nombre en la galería no se actualiza al cambiarlo** | Al compartir, el documento guarda una copia del nombre de ese momento, así que cambiarlo después no afecta a lo ya publicado. Es deliberado: actualizarlo exigiría permitir escritura sobre `landing_gallery`, lo que también abriría la puerta a editar dibujos ajenos. El `uid` sí está guardado, así que si algún día se quiere resolver, lo correcto es una Cloud Function que actualice los documentos del usuario al renombrarse, no abrir la regla. | Sesión 2026-11-06 | 🟢 Decisión tomada |
| **Migrar @usuario sin dejar fuera a nadie** | Al separar @usuario de nombre real hay un riesgo real: usuarios creados antes pueden no tener `username`, tenerlo repetido, o tenerlo con mayúsculas. Antes de exigir que sea único hay que: (1) auditar cuántos duplicados y vacíos hay hoy, (2) decidir qué pasa con un duplicado — nadie debe perder el acceso, (3) rellenar los que falten de forma automática, (4) solo entonces activar la unicidad. Nunca al revés. | Sesión 2026-11-06 | 🔴 Antes de tocar nada |
| **¿Sigue haciendo falta el código corto?** | Si cada @usuario es único, el código de invitación deja de aportar: ya se puede añadir a alguien por su @usuario. El QR y el enlace **sí siguen teniendo sentido**, pero deberían llevar el @usuario en vez del código. Decidir si se retira el código, y qué pasa con los QR ya compartidos que llevan el viejo. | Sesión 2026-11-06 | 🟡 Media |
| **Revisar dónde más se pide iniciar sesión de más** | El salto al login desde el viewer ya está arreglado, pero conviene repasar el resto de caminos: abrir un enlace de invitación, volver tras cerrar la pestaña, el enlace mágico abierto en otro navegador. En cada uno, comprobar si ya hay sesión antes de pedir nada, y si hace falta recargar para que el arranque reconozca al usuario. | Sesión 2026-11-06 | 🟡 Alta |
| **~~Notificaciones push nunca llegan~~ ✅** | Aunque el usuario acepte los permisos, no llega ninguna notificación al recibir un dibujo, en ninguna cuenta y en Chrome. Hay que revisar la cadena entera: permiso concedido → token FCM guardado en `users/{uid}.fcmToken` → la Cloud Function en `functions/` dispara al crearse un sketch → el service worker `sw.js` la recibe en segundo plano. Comprobar también si la Function está desplegada y si sus logs muestran errores. | Sesión 2026-11-05 | 🔴 Alta |
| **Separar @usuario de nombre real** | Hoy Ajustes muestra el nombre real arriba, pero el identificador que importa es el @usuario (es con lo que te buscan y te agregan). Propuesta: fuera se ven solo @usuario, correo y avatar; el nombre real se mueve a una pantalla "Perfil" junto a correo y @usuario, que es donde se editan los tres. | Sesión 2026-11-05 | 🟡 Alta |
| **Ver el QR o enlace de un amigo** | Desde la ficha de un amigo, poder ver su QR y su enlace para compartirlo con terceros. | Sesión 2026-11-05 | 🟡 Media |
| **Aceptar términos al empezar** | Ventana en el primer uso donde el usuario lee y acepta términos y privacidad, con enlaces a ambos. Guardar la aceptación (fecha y versión del documento) en el documento del usuario. | Sesión 2026-11-05 | 🔴 Pre-lanzamiento |
| **Enlaces a términos y privacidad dentro de la app** | Desde Ajustes, junto a la fila de Sitio web. | Sesión 2026-11-05 | 🟡 Alta |
| **Estados vacíos y de error que orienten** | Hoy un fallo muestra un aviso genérico, y una bandeja vacía o una lista de amigos sin nadie se quedan en blanco. Cada estado vacío debería decir qué hacer a continuación, no limitarse a no mostrar nada. Es de lo que más separa una app cuidada de una a medio hacer. | Sesión 2026-11-05 | 🟡 Alta |
| **Evitar saltos de layout al cargar** | Al pasar de "Cargando…" al contenido los elementos se desplazan. Reservar el espacio desde el principio (alto mínimo o esqueletos) para que nada brinque. | Sesión 2026-11-05 | 🟡 Media |
| **Onboarding de 30 segundos** | Quien entra por primera vez debería poder dibujar algo ANTES de que se le pida nada. Hoy lo primero es un login. | Sesión 2026-11-05 | 🟡 Alta |
| **Botón "Borrar mi cuenta"** | Obligatorio para App Store. Debe eliminar el documento del usuario, amistades, sketches, token FCM y la cuenta en Firebase Auth. (Duplica F15; se mantiene aquí por prioridad.) | Sesión 2026-11-05 | 🔴 Pre-lanzamiento |
| **Comportamiento sin conexión** | Hoy no hay respuesta clara si se cae la red: ni aviso ni reintento. Definir qué ve el usuario y si se encola el envío. | Sesión 2026-11-05 | 🟡 Media |
| **Deshacer tras un trazo que salió del lienzo** | Un gesto que sale y vuelve a entrar se guarda como varios tramos, así que deshacer quita uno por vez en lugar del gesto completo. Decidir si debe agruparse por gesto. Consecuencia conocida del cambio del 2026-11-05. | Sesión 2026-11-05 | 🟢 Baja |
| **Contador de usuarios en la landing** | Junto a los dibujos enviados, mostrar cuántas cuentas se han creado (activas o no). Esa zona debe ser vistosa: fondo claro que contraste con el resto de la página y un título que explique qué se está mirando, porque hoy un número suelto no se entiende. Requiere escribir el total en `stats/global` al crear cuenta. | Sesión 2026-11-04 | 🟡 Rama bandeja |
| **Carrusel para galería y opiniones** | Carrusel que se detiene al pasar el cursor. Va en la rama de la bandeja, no a main. | Sesión 2026-11-04 | 🟡 Rama bandeja |
| **Países que usan la app** | Contador de países distintos, inferido del idioma o la zona horaria del navegador (sin pedir ubicación). | Sesión 2026-11-04 | 🟡 Rama bandeja |
| **Testimonios: recoger los reales desde la app** | Los 3 testimonios que había eran inventados como relleno — eliminados. Para tener reales: botón "Deja tu opinión" en Ajustes que guarda en `landing_testimonials` con `approved:false`; la landing solo muestra las aprobadas; el dueño aprueba desde la consola de Firebase. Necesita reglas nuevas. | Sesión 2026-11-03 | Pendiente |
| **Galería: botón "Compartir en la galería"** | Hoy no hay forma de que un dibujo llegue a `landing_gallery`. Agregar un botón al terminar un dibujo que lo copie ahí **con permiso explícito del autor**, nunca automático. La landing ya lee esa colección, pero `createGalleryCard` espera un campo `stroke.pts` que la app nunca escribió: hay que reescribirlo contra el formato real. Necesita reglas nuevas. | Sesión 2026-11-03 | Pendiente |
| **Contador: añadir usuarios y países** | El contador de dibujos ya funciona en vivo. Sumar: cantidad de cuentas creadas y número de países distintos. Requiere escribir esos datos en `stats/global` desde la app (el país se puede inferir del idioma o la zona horaria, sin pedir ubicación). | Sesión 2026-11-03 | Pendiente |
| **Hero: rotar varios dibujos reales** | Hoy el hero anima una sola flor generada por código. Mejor: varios dibujos reales que se alternen cada pocos segundos. | Sesión 2026-11-03 | Pendiente |
| **Iconos propios en vez de emoji** | Las tarjetas usan 🎨 ✉️ 🎬 ⏳. Reemplazar por SVG en el estilo de la app. Aplazado hasta el lanzamiento. | Sesión 2026-11-03 | Para el lanzamiento |
| **🔴 La app no funciona en Safari** | Funciona en Chrome pero no en Safari. ~90% de los usuarios de iPhone usan Safari, así que hoy la app está rota para la mayoría del público de iOS — es el bug más caro que tenemos. Sospechas a revisar: (1) `-webkit-background-clip:text` y las animaciones del logo, (2) los eventos pointer y `touch-action` tras quitar los listeners touch, (3) la persistencia de Firebase Auth con ITP (Safari borra el storage de sitios sin interacción a los 7 días), (4) `navigator.share`/`clipboard` que piden gesto del usuario, (5) `env(safe-area-inset-*)`, (6) codecs de MediaRecorder para el video (Safari no soporta webm). Hace falta probar en un iPhone real o en el simulador de Safari y anotar el error exacto de la consola. | Sesión 2026-11-02 | 🔴 CRÍTICO |
| **Avatares pasan sobre el header de Settings al hacer scroll** | z-index del header de Settings debe ser más alto. | Sesión 2026-10-29 | ✅ Corregido |
| **Hover en avatares mueve algo blanco debajo/sobre ellos** | Efecto hover en lista de amigos crea artefacto blanco visible. | Sesión 2026-10-29 | ✅ Corregido |
| **"Cerrar sesión" texto aparece en inglés** | El label de logout aparece en ambos idiomas, debe eliminarse y dejar solo el botón. | Sesión 2026-10-29 | ✅ Corregido |
| **Versión 1.0.0-beta desactualizada** | Actualizar a v1.20.0 para reflejar el estado real del proyecto. | Sesión 2026-10-29 | ✅ Corregido |
| **Splash logo se nota desapareciendo al volar** | Al hacer la animación fly-to-header, el original se ve desvaneciéndose en el centro. Ocultar inmediatamente. | Sesión 2026-10-29 | ✅ Corregido |
| **Theme toggle se ve feo** | Rediseñar Auto/Dark/Light como pill/segmented control más estilizado. | Sesión 2026-10-29 | ✅ Corregido |
| **Branding en sketch viewer:** al abrir un sketch recibido, mostrar logo SketchSend + nombre del usuario que lo envió. No solo al descargar video/imagen — brandear toda la experiencia de visualización. | Sesión 2026-10-29 | Pendiente |
| **QR estilizado con forma/estilo de la app** | El QR actual es genérico. Hacerlo con los colores y estilo visual de SketchSend (colores rainbow, fondo oscuro). | Sesión 2026-10-29 | Pendiente |
| **Tagline/slogan para la app** | Buscar una frase corta en inglés que defina SketchSend. Actualmente "Donde cada mensaje es un dibujo" en español. Debe ser memorable y comunicar la esencia de la app. | Sesión 2026-10-29 | Pendiente |
| **Estandarizar logo en toda la app** | Mismo logo (wordmark rainbow + lápiz) en: OG image, favicon, viewer, videos descargados, imágenes descargadas, header de la app, notificaciones. Un solo diseño consistente. | Sesión 2026-10-29 | Pendiente |
| **Mostrar dibujos caducados en vez de ocultarlos** | Hoy un dibujo que expira desaparece sin rastro y el usuario nunca supo que lo tuvo. Dejar la tarjeta en la bandeja diciendo "Mensaje no disponible — caducó hace XX", con el avatar y @usuario de quien lo envió y una X para borrarla. Enseña que los dibujos caducan y crea urgencia la próxima vez (el efecto FOMO de Snapchat). Ojo: la tarjeta debe sobrevivir al borrado por TTL del documento, así que hace falta guardar un registro ligero aparte o marcar el documento como caducado en vez de borrarlo. | Sesión 2026-11-02 | Pendiente |
| **Variaciones del pincel rainbow** | Explorar: (1) Glow momentáneo al dibujar que desaparece. (2) Dibujo que se vuelve blanco/negro y vuelve a colores periódicamente. (3) Animación de colores que pasa por el dibujo completo (colores se mueven por los trazos). (4) Colores que se mueven por detrás del trazo. Para versiones premium/futuras del pincel. | Sesión 2026-11-02 | Pendiente |
| **Landing page: guardar dibujo del mini-canvas** | Guardar el dibujo del visitante en localStorage y cargarlo después del login/registro, para que no pierda su primer dibujo. | Sesión 2026-11-02 | Pendiente |
| **Eliminar duplicado sketchsendv14.html** | index.html y sketchsendv14.html son el mismo archivo. Mantener solo index.html como fuente y eliminar el duplicado. | Sesión 2026-11-02 | Deuda técnica |
| Dominio temporal: usar `iamjosecastro.com` hasta conseguir dominio de SketchSend | Usuario tiene este dominio disponible. sketch-send.com está ocupado. Buscar alternativas: sketch-send.com, sketchsend.io, etc. | Pendiente |
| **Prioridades competitivas (SIEMPRE PRESENTES):** (1) Retención: streaks, notificaciones in-app. (2) Onboarding que impresione en 30s. (3) Board público + concursos (nadie lo tiene). (4) Replay timing perfecto. (5) Monetización inteligente (no repetir errores de Zynga). (6) Nicho primero, mainstream después. | Análisis competitivo | Estrategia — aplicar en cada decisión de diseño y desarrollo |

---

## 🔍 ESTUDIO DE COMPETENCIA

Está en **COMPETENCIA.md** (2026-11-15, con fuentes). Tres conclusiones que
cambian decisiones:

1. **Los competidores reales son noteit y Locket**, no las redes grandes.
   Su ventaja entera es el **widget**: el dibujo llega sin abrir nada. Ese
   es el argumento fuerte para la app nativa, no el estar en la tienda.
2. **Draw Something murió porque la gente se cansó de dibujar**, y porque
   los turnos creaban deuda. Nunca meter rachas ni turnos.
3. ⚠️ **Lo que diluyó BeReal fue abrirlo a cuentas públicas.** La idea de
   que los estados Pro los vea todo el mundo (F6) es ese mismo error: si se
   hace, en una sección aparte, nunca mezclado con los de tus amigos.

---

## ✅ sketch-send.com EN MARCHA (2026-11-14)

DNS configurado, CNAME publicado, dominio añadido a los Authorized domains
de Firebase Auth y login funcionando. La app está en `/app/` y la landing
en la raíz.

**Lo que queda de esto:**
- `firebase deploy --only functions` — el enlace que abre la notificación
  ya apunta a `sketch-send.com/app/`, pero corre la versión anterior hasta
  que se despliegue.
- Settings → Pages → **Enforce HTTPS**, si GitHub ya emitió el certificado.

---

## 🗂️ ESTRUCTURA DEL SITIO (2026-11-14)

```
/                  la landing
/app/              la app        ← antes estaba en la raíz
/app/sketchsendv14.html   fuente de la app (copiar a /app/index.html al editar)
/admin.html        moderar
/privacy.html /terms.html
/landing.html      redirección a / (enlaces viejos)
/sw.js /manifest.json      se QUEDAN: los usa quien ya instaló la app
/app/sw.js /app/manifest.json   los de la estructura nueva
```

Lo delicado: hasta ahora la app vivía en la raíz, así que todos los enlaces
compartidos apuntan ahí. La landing reenvía a `/app/` los que llevan
`?view=`, `?add=`, `?u=` o los parámetros del login por correo, y también
cuando se abre desde la app instalada, que arranca en la raíz. Sin eso,
cada enlace ya enviado dejaría de funcionar. Lo vigila `test-routing.js`.

---

## 🧪 CÓMO SE PRUEBA (2026-11-15)

```
./test-todo.sh            los dos motores
./test-todo.sh webkit     solo el de Safari
```

Hasta hoy todo se probaba **solo en Chromium**, que no dice nada de iPhone
ni iPad. Ahora las 13 pruebas corren también en **WebKit**, el motor de
Safari. Para conseguirlo hubo que permitir dos servidores en la red del
entorno y servir las páginas por HTTP en vez de `file://` (WebKit rechaza
por CORS cargar el SDK de Firebase desde un archivo local).

**Lo que WebKit SÍ caza:** diferencias de CSS y de API, que es la mayoría.
Lo encontrado al estrenarlo: WebKit engorda los glifos de la fuente de
reserva para fingir los pesos de 600 arriba, y la misma cara mide un 5,3%
más que en Chromium. No produce salto (el CLS sale 0,0000 igual), pero
está documentado en test-layout-shift.js. Probé a evitarlo con
`font-synthesis:none` y con nombres PostScript; ninguna de las dos lo
impide.

**Lo que NO caza, y hay que probar en un aparato de verdad:**
- Los permisos de notificación de iOS (hay que instalar en pantalla de
  inicio; el diálogo solo sale desde un toque).
- Que `MediaRecorder` exista: la build de Linux ni lo trae, el Safari real
  sí, solo que con MP4 en vez de webm.
- El teclado, la barra del navegador que aparece y desaparece, los gestos.
- Que el login con Google no dé vueltas (fue un fallo real de ITP).

---

## 📋 PEDIDO EL 2026-11-15 (pendiente)

| # | Qué | Detalle |
|---|-----|---------|
| P1 | **Ajustes: los títulos son enlaces** | ✅ Hecho 2026-11-15. Privacidad y Términos son `<a>` de verdad; Opinión responde también al teclado. Opinión y Web van en color de acento (son acciones), las legales en el color del texto |
| P2 | **Ajustes: detalles** | ✅ Hecho 2026-11-15. Idioma y Tema comparten la clase `.seg`. Versión junta. Y el fondo feo del replay NO era de estilo: el código pintaba el hermano equivocado y teñía el bloque de texto en vez de la barrita del interruptor, que además nunca se encendía |
| P3 | **El video, mejor presentado** | ✅ Hecho 2026-11-15. Sin franja: el dibujo usa el alto entero y la marca va encima, con un degradado que se desvanece hacia arriba y no deja borde |
| P4 | **Punto verde de conectado** | ✅ Hecho 2026-11-16. Tres estados: verde (últimos 5 min), ámbar (última hora), nada. En carrusel, bandeja y Ajustes. Sin colección nueva: cada quien deja `lastSeen` en SU documento, cada 4 min y solo con la pestaña a la vista. **Ojo al crecer**: refrescar los puntos lee a todos los amigos cada 3 min; con cientos de usuarios habrá que pasarlo a un documento único de presencia |
| P5 | **Aviso flotante al recibir** | ✅ Hecho 2026-11-15. Aviso con avatar, tocable, que abre la bandeja; la fila nueva entra animada. Al abrir la app no avisa de los pendientes (saldrían todos de golpe) y la pila no pasa de tres |
| P6 | **La cuenta del creador, amiga de todos** | ✅ A medias 2026-11-16. Toda cuenta NUEVA queda emparejada con @jose al registrarse; se busca por @usuario, no por un uid escrito a mano. **Falta**: la insignia de "creador" en el perfil, y decidir si emparejar también a los 17 que ya existen (meterles un amigo sin avisar es una decisión tuya, no mía) |
| P7 | **El hero de la landing: dibujos de verdad** | En vez de la flor inventada, reproducir los dibujos reales de la galería uno a uno, del más nuevo hacia atrás y rotando, al ritmo al que se dibujaron. Sin nombre de autor |
| P8 | **"Pruébalo tú mismo": lienzo del tamaño real** | Para que cuadre con lo que la app hace de verdad |

---

## 👀 "VIERON TU DIBUJO" (2026-11-15)

Hecho, pero **necesita desplegar las funciones** para que funcione:
`firebase deploy --only functions`.

Va en el servidor y no en el navegador a propósito: desde el cliente,
escuchar los dibujos que uno envió significa descargarlos ENTEROS, y un
dibujo pesa cientos de kilobytes porque los trazos viven en el mismo
documento que el estado. Quien enviara diez al día se bajaría varios megas
solo para enterarse de un "visto". El servidor ya tiene el documento
delante.

**Pendiente de decidir:** hoy el `viewed` solo se marca cuando el
destinatario abre el dibujo DENTRO de la app. Quien abre un enlace público
sin sesión no puede escribirlo (las reglas no se lo permiten, y está bien
que sea así). O sea que un dibujo visto solo por enlace no avisa. Habría
que decidir si eso importa.

---

## 🎓 CLASES Y PROFESORES (idea de Jose, 2026-11-16)

**Está analizada en MONETIZACION.md y es la vía de ingresos más fuerte que
hay sobre la mesa.** Resumen: un profesor crea una clase, genera un enlace
por alumno, los alumnos dibujan SIN cuenta, y él lo ve todo desde un panel.

| # | Qué | Detalle |
|---|-----|---------|
| C1 | **Versión mínima** | Crear clase → N enlaces → los alumnos dibujan → cuadrícula con todos los dibujos, reproducibles y descargables. **Sin tiempo real ni cronómetro en la v1** |
| C2 | ⚠️ **Menores: resolver ANTES de programar** | Los términos dicen 13+ y una clase son niños. El diseño ya esquiva casi todo (sin cuenta, sin correo, sin nombre), pero eso hay que mantenerlo a propósito y escribirlo en la política, no que pase por accidente. COPPA y RGPD-K |
| C3 | **Enlaces de clase que caducan** | Uno por alumno, de un solo uso y con fecha de caducidad. Si no, es un lienzo público con el nombre del colegio |
| C4 | **Ver en vivo: aplazado** | Un documento por trazo sale carísimo en Firestore. El replay ya da el grueso del valor pedagógico |
| C5 | **Validar antes de construir** | Añadir "¿Eres profesor/a?" al formulario de la landing. Y hablar con UN profesor de arte de verdad: eso vale más que el análisis entero |

---

## 🙋 AMISTADES — lo que sigue pendiente (2026-11-17)

| # | Qué | Estado |
|---|-----|--------|
| F-a | **Amigos en común en el popup de solicitud** | Decidido que sí, pero aún sin hacer. Es lo que ayuda a decidir si aceptas, mucho más que saber quién ya es tu amigo |
| F-b | **Qué hacer con una solicitud rechazada** | Jose tiene razón en frenar: a veces se rechaza por error o en broma, y bloquear para siempre es desproporcionado. Lo acordado a pensar: **una espera** (p. ej. 7 días) en vez de un bloqueo, más un **Bloquear** aparte y explícito para el acoso de verdad. Y quien rechazó siempre puede agregar a la otra persona él mismo, que es la salida al rechazo por error |
| F-c | **Las reglas de `friendships` siguen abiertas** | `allow read, write: if request.auth != null`: cualquiera con cuenta puede escribir en amistades ajenas, así que "aceptar" no está protegido de verdad. Es el S3 de SEGURIDAD y ahora importa más que antes |

---

## 🗣️ A DECIDIR (planteado por Jose 2026-11-16)

| # | Qué | Estado |
|---|-----|--------|
| D-a | **La ventana al entrar enseña amigos que ya tienes** | Jose tiene razón: para eso están Ajustes y el carrusel. Mejor enseñar los **amigos en común** con quien te envía la solicitud, que es lo que ayuda a decidir. Mantener solo al creador, que sí es un desconocido. **Y verificar que la ventana funciona de verdad: aún no se ha probado con datos reales** |
| D-b | **Qué pasa con quien envió una solicitud rechazada** | Hoy: nada, nunca se entera, y el documento se borra. Eso permite **volver a pedirlo una y otra vez**, que es acoso. Dije que guardar un "no" no servía de nada y me faltaba ese caso. Lo razonable: un registro callado que no ve ninguno de los dos y que solo sirve para no repetir |

---

## 💰 MONETIZACIÓN Y BANDEJA DE SALIDA (pedido 2026-11-16)

| # | Qué | Detalle |
|---|-----|---------|
| M1 | **Bandeja de SALIDA** | Solución de Jose, y resuelve el problema de coste: la lista guarda solo "enviado a @usuario" + una **miniatura**, nada más. Lo caro era descargar los trazos enteros; una miniatura PNG generada al enviar pesa ~8 KB frente a los ~400 KB del dibujo. Va en su propio documento ligero, con el mismo `expiresAt`, así el TTL lo borra solo. Se marca como leído cuando el otro lo abre |
| M2 | **Agrupar la bandeja por persona** | Quien te escribió último arriba, con todos sus dibujos listados debajo. Evita repetir avatar y punto en cada fila. Pedido para la siguiente versión |

---

## 🙋 AMISTADES Y AVISOS (pedido 2026-11-14 — anotado, sin construir)

| # | Qué | Detalle |
|---|-----|---------|
| A1 | ✅ **Hecho 2026-11-16.** Las amistades se aceptan | Hoy añadir a alguien crea la amistad de golpe: el otro se entera porque aparece en su lista. Debe haber **solicitud → aceptar o rechazar**. Cambia el modelo: `friendships` pasa a tener `estado: 'pendiente' \| 'aceptada'` y quién la pidió. **Ojo con las reglas**: hoy son `allow read, write: if request.auth != null`, o sea que cualquiera con cuenta puede crear o borrar amistades ajenas (ver S3). Esto hay que arreglarlo A LA VEZ, porque si no, aceptar no significa nada: cualquiera podría escribir `aceptada` en la amistad de otro |
| A2 | ✅ **Hecho 2026-11-16.** Ventana al entrar | Al abrir la app, si hay solicitudes nuevas o amigos nuevos desde la última vez, una ventana emergente con **nombre y foto** de cada uno. Con solicitudes: botones aceptar/rechazar ahí mismo. Sin ellas: solo "te agregó", para enterarte de quién es. Hace falta guardar la última vez que se vio, para no repetir a los mismos. Reutiliza el avatar y el popup de perfil que ya existen |
| A3 | **Correos a los usuarios** | (1) De bienvenida al registrarse. (2) De vez en cuando, cuando haya algo nuevo. **Firebase no envía correo** salvo los de login: hace falta un servicio (la extensión *Trigger Email* de Firebase con SendGrid o Mailgun, o Resend, que es lo más sencillo). Tres cosas antes de mandar el primero: hace falta **buzón de verdad** en `hello@sketch-send.com`; todo correo masivo necesita **enlace para darse de baja** (lo exigen la CAN-SPAM y el RGPD); y hay que registrar SPF/DKIM en el dominio o irá a spam. El correo ya está guardado en `users`, y los de la landing en `landing_emails` |

---

## 🐞 ENCONTRADO AL PROBAR (2026-11-12 / 13)

| # | Qué | Estado |
|---|-----|--------|
| B1 | **La bandeja no se actualizaba en vivo.** *(Mi diagnóstico anterior era falso: `cargarBandeja()` SÍ usa `onSnapshot`.)* Lo que pasaba es que la escucha actualizaba los datos y el contador pero **nunca repintaba la lista**, así que un dibujo que llegaba con la bandeja abierta no salía hasta cerrarla y volver a abrirla | ✅ Arreglado — repinta si está abierta, conservando el scroll. De paso, la hora de caducidad se lee en cada cambio y no una sola vez al montar la escucha |
| B2 | **El carrusel se reiniciaba al llegar al final** en vez de seguir girando | ✅ Arreglado — la primera columna se MUEVE al final y se le resta su ancho a la posición, así que en pantalla no cambia nada. Se mueven los elementos en vez de clonarlos a propósito: un clon saldría con el lienzo en blanco, porque el dibujo se está reproduciendo en el original |
| B3 | El contador de la landing decía **2 usuarios habiendo 17**: solo subía al CREAR la cuenta, así que nadie anterior a ese código se contó | ✅ Arreglado — se cuenta la primera vez que cada cuenta entra y queda marcada, así converge sola |
| B4 | **El logo de la barra se veía ~1 s y desaparecía** al recargar la landing. Estaba visible desde el principio y solo se ocultaba cuando arrancaba la animación de scroll, que espera a que el splash aterrice (~2,7 s) | ✅ Arreglado |
| B5 | En la galería **cada dibujo salía como una tira estrecha**: la tarjeta era 4:3 fija y los dibujos son verticales (416x557 los reales). Usaban el 56% del ancho | ✅ Arreglado — cada tarjeta toma la proporción de su dibujo |
| B6 | **Las 7 mejoras de la rama no estaban en main**, así que al probar no se veía ninguna: ni lienzo vertical, ni reto, ni aviso de red, ni bandeja al derecho, ni 2 filas | ⚠️ Falta fusionar |

---

## 📱 APP NATIVA — qué haría falta

Hoy es una web instalable (PWA). Para estar en las tiendas:

| Vía | Qué cambia en el código | Coste | Qué gana |
|-----|------------------------|-------|----------|
| **Google Play (TWA)** | Casi nada: se envuelve la web igual que está. Hace falta firmar la app y publicar un `assetlinks.json` en el dominio | 25 USD, una vez | Aparece en la tienda; las notificaciones suben al 100% |
| **App Store (Capacitor)** | Más: notificaciones nativas en vez de FCM web, revisar que el lienzo responda al tacto como esperan, y Apple exige borrar cuenta (ya está) y política de privacidad (ya está) | 99 USD/año + 30% de los pagos | Notificaciones en iOS sin instalar a mano, contactos, vibración |

Lo importante: **no hay que reescribir la app**. El motor de dibujo, el replay y
Firebase se quedan igual. Lo que cambia es el envoltorio y las notificaciones.

---

## 📨 ENVIAR A QUIEN NO ES TU AMIGO (encontrado 2026-11-17)

Jose lo vio así: si te eliminan justo después de mandarte algo, **puedes
seguir respondiendo aunque ya no seáis amigos**. Mirándolo, el agujero es
más ancho:

**No hay NINGUNA comprobación de amistad al enviar**, ni en el código ni en
las reglas. El carrusel solo enseña amigos, pero eso es cosmética: quien
tenga el uid de alguien puede mandarle dibujos sin ser nada suyo.

| # | Qué | Detalle |
|---|-----|---------|
| E1 | **Arreglo de verdad: comprobarlo en las reglas** | ⬜ PENDIENTE. La regla tendría que mirar si existe la amistad. Para eso Firestore necesita poder construir la RUTA del documento, y hoy las amistades tienen ID automático. Hay que pasar a un ID deducible (los dos uid ordenados, `uidA_uidB`) y migrar las que ya existen. No es difícil pero toca datos vivos. **Las reglas del 2026-11-16 no arreglan esto**: `sketches` sigue exigiendo solo que `from` seas tú |
| E2 | **Parche mientras tanto: en el cliente** | ✅ HECHO 2026-11-16. `sigueSiendoAmigo()` en `enviarSketchFirestore`, así que responder a quien ya te eliminó sale con un aviso en vez de enviarse. Falla **abierto** si la lista de amigos aún no cargó, a propósito. **No es seguridad**: cualquiera puede saltarse el navegador. Eso es E1 |
| E3 | **Decidir qué pasa con lo ya enviado** | Un dibujo que llegó ANTES de dejar de ser amigos, ¿se puede seguir abriendo? Yo diría que sí: ya se envió, y borrarlo retroactivamente sorprende más de lo que protege |

---

## 🔴 SEGURIDAD — hallazgos en las reglas de Firestore (2026-11-11)

Revisadas las reglas que me pasaste. Lo primero está **comprobado en vivo**,
sin iniciar sesión, desde fuera.

| # | Qué | Gravedad | Arreglo |
|---|-----|----------|---------|
| S1 | **Cualquiera puede descargar el correo de todos los usuarios.** `match /users/{userId} { allow read: if true }` y los documentos guardan `email` y `fcmToken`. La clave de API es pública por diseño (está en el HTML), así que basta una URL. Verificado: devuelve `email` y `fcmToken` de usuarios reales sin autenticarse | 🔴 Alta — datos personales, y con el RGPD por medio | **Una línea, ya**: `allow read: if request.auth != null`. Comprobado que nada sin sesión lee `users`: el visor público saca el nombre del propio dibujo (`fromName`), y la landing no toca la colección. Cierra la descarga anónima |
| S2 | Aun con S1 arreglado, cualquiera que se registre puede leer el correo de todos | 🟡 Media | Mover `email` y `fcmToken` a `users/{uid}/privado/datos` con `allow read: if request.auth.uid == uid`. La función en la nube usa el Admin SDK, así que se salta las reglas y la sigue leyendo; solo hay que cambiarle la ruta. Necesita migrar los usuarios que ya existen |
| S3 | `friendships`: `allow read, write: if request.auth != null`. Cualquiera con cuenta puede **borrar o inventar amistades ajenas**, no solo las suyas | 🟡 Media | Exigir que el uid esté en el documento: `request.auth.uid in resource.data.uids` |
| S4 | `stats`: `allow write: if request.auth != null`. Cualquiera puede poner el contador de la landing en lo que quiera | 🟡 Media | Permitir solo incrementos, o escribirlo desde la función en la nube |
| S5 | `fcmTokens`: `allow read, write: if request.auth != null`. Cualquiera con cuenta lee y **sobrescribe** los tokens de los demás, y les deja sin avisos. (La colección parece sin usar: los tokens viven en `users`) | 🟡 Media | Si no se usa, borrar el bloque |
| S6 | `landing_testimonials` y `landing_gallery` están **declarados dos veces**. El segundo bloque dice `allow write: if false`, pero Firestore une los bloques con OR: basta que uno permita. O sea que ese segundo bloque no protege nada, solo despista | 🟢 Baja | Borrar los bloques duplicados |
| S7 | `landing_emails` permite `update` sin sesión, así que cualquiera puede sobrescribir la fila de un correo ajeno | 🟢 Baja | Dejar solo `create` |
| S8 | `sketches` `allow update` deja al destinatario cambiar **cualquier** campo, incluidos los trazos | 🟢 Baja | Limitarlo a `viewed` |

**No es un fallo:** `sketches` `allow get: if true` es a propósito y está bien
pensado — el ID tiene 20 caracteres aleatorios y `list` sí exige ser parte.

---

## 🔧 DEUDA TÉCNICA

- **`firebase-functions` desactualizado.** Al desplegar (2026-11-16) la CLI
  avisa de que `^6.0.0` está viejo y sugiere `@latest`. El mismo aviso dice
  que la subida trae cambios que rompen. No se toca ahora: no gana nada y
  arriesga lo que acaba de funcionar. Hacerlo en un momento tranquilo,
  leyendo antes qué cambia, y desplegando justo después para comprobarlo.

| Tarea | Detalle |
|-------|---------|
| `sketchsendv14.html` duplicado de `index.html` | Mantener solo uno como fuente. Decidir si renombramos o eliminamos el .html numerado. |
| Service Worker cache versión `sketchsend-v4` | Actualizar nombre de cache cuando haya cambios breaking en SW |
| Strokes se comprimen antes de guardar | Verificar que el límite de 1MB de Firestore no se alcanza con dibujos complejos |
| Versionado de la app | Agregar número de versión visible (ej: v1.5.0) en la UI y actualizar con cada release. Llevar changelog. |


---

## 📐 ESTRATEGIA DE RAMAS GIT

```
main                    → PRODUCCIÓN (GitHub Pages)
  └── claude/sharp-...  → DESARROLLO (trabajo de Claude)
        └── feature/*   → FEATURES GRANDES (cuando aplique)
```

**Regla:** Claude trabaja en `claude/sharp-hamilton-JPQNj`. Cuando algo está listo → merge a `main`.

---

## 🔵 ESTRATEGIA: convertir SketchSend en plataforma

> Nota de la sesión 2026-11-04. La idea fundacional del proyecto es que otros
> construyan encima y paguen por ello. Esto es lo que haría falta.

**El obstáculo real.** Hoy no hay nada que vender aparte de la app entera. Las
funciones existen, pero viven dentro de un único HTML de 4.200 líneas donde el
motor de dibujo, la interfaz y Firebase están entrelazados. Nadie puede tomar
"el replay" sin llevarse todo lo demás. Antes de cobrar por una pieza hay que
poder separarla.

**Qué es lo valioso.** No el lienzo: dibujar en canvas lo resuelve cualquiera en
una tarde. Lo difícil y distintivo es **el replay con el ritmo original** y **el
link que reproduce un dibujo sin instalar nada**. Eso es lo que otra app querría
y no querría construir. El formato de trazos y su compresión son el activo.

**Orden sensato, cada paso útil por sí mismo:**

| # | Paso | Para qué |
|---|------|----------|
| 1 | Extraer motor de dibujo + replay a una librería sin UI ni Firebase, con pruebas propias | Hace posible todo lo demás; de paso la app queda más mantenible |
| 2 | Publicarla gratis en npm | Adopción y credibilidad antes de cobrar; nadie paga por algo que no probó |
| 3 | SDK embebible: un `<script>` y un div | El 90% de los interesados quiere pegar dos líneas, no integrar una API |
| 4 | API de pago con claves, cuotas y facturación | Solo aquí entra dinero — y exige backend propio: Firebase desde el cliente no sirve |

**Dos cosas que conviene saber antes de empezar.** El paso 4 cambia el negocio:
pasas de una app que se mantiene sola a un servicio con clientes que esperan
disponibilidad, soporte y versiones estables. Y el paso 1 es el único que vale
la pena aunque nunca llegues al 4, porque mejora la app igual.

**Lo primero, y es barato:** publicar la especificación del formato `.SKS` y un
visor de código abierto. Mide el interés real sin construir infraestructura.

---

## 📣 PLAN DE DISTRIBUCIÓN (sesión 2026-11-09)

> Nace de analizar un video de "Vibecodingiseasy" sobre qué es valioso ahora
> que cualquiera puede construir apps. **La cifra que muestra es real y está
> verificada**: Sensor Tower contó ~560.000 apps nuevas en la App Store en el
> primer semestre de 2026, casi tantas como en todo 2025, confirmado por
> 9to5Mac, TechCrunch y medios europeos por separado.
>
> **El dato que el video omite y que importa más:** las apps se duplicaron
> pero las descargas solo subieron un 2% (17.600 millones en el semestre).
> La oferta explotó, la demanda no. Construir dejó de ser el foso.
>
> **Lo que del método NO aplica a SketchSend:** el video enseña a vender un
> infoproducto a un nicho con un problema que la gente busca. Nadie busca
> "cómo mandar dibujos a mis amigos". SketchSend se muestra, no se explica.
>
> **La ventaja que sí tenemos:** cada dibujo enviado ya es una pieza de
> contenido. El del video tiene que fabricar un consejo diario; nosotros
> producimos material cada vez que alguien usa la app.

| # | Qué | Por qué | Estado |
|---|-----|---------|--------|
| D1 | **Video vertical compartible** | El modelo TikTok: cada pieza compartida es publicidad gratis | ✅ Hecho 2026-11-14. Marco fijo 1080x1920 (antes grababa el lienzo de la pantalla: en un portátil salía de 266x474). Duración acotada a 10 s, acelerando por igual si el dibujo fue más largo. Marca abajo con @usuario a la izquierda y el logo con los colores en movimiento. **Falta**: poder sacar el video de un dibujo RECIBIDO, no solo del propio — ver F19 |
| D2 | **Captar correos desde la landing** | Hoy quien visita y no se registra se pierde para siempre. Una lista es tuya; los seguidores de una red no | ✅ Hecho — formulario en la landing escribe en `landing_emails`. Las reglas impiden leer la lista desde el cliente, así que se exporta desde la consola |
| D3 | **Reto semanal** — un tema por semana, el mismo para todos | Da razón para volver, produce contenido solo y es compartible por naturaleza | ✅ **Primera mitad hecha 2026-11-10.** 20 retos que rotan. No hay backend: el reto se CALCULA de la fecha en UTC, así que es el mismo en todo el planeta y cambia a la vez (lunes 00:00 UTC). Insignia en la cabecera (en móvil se oculta: salía cortada) y primera sugerencia sobre el lienzo, también al limpiar. **Falta la segunda mitad:** marcar los dibujos con el reto y la galería de los mejores — ver R1 |

### Pendiente del reto semanal

| # | Qué | Detalle |
|---|-----|---------|
| R1 | Marcar el dibujo con el reto de esa semana | ✅ Hecho 2026-11-11. Las reglas NO validan con `hasOnly`, así que añadir el campo es seguro. Se guarda el **número de semana**, no el texto: el texto cambia con el idioma de quien envía y no se podría agrupar |
| R2 | Galería de los mejores del reto | Depende de R1: sin la marca no hay por dónde filtrar |
| R3 | Avisar del reto nuevo | Los lunes. Reutilizar las notificaciones push que ya funcionan |

**Lo que NO hacer todavía:** ProductHunt, prensa o cualquier empujón de
tráfico mientras la app siga rota en Safari. Una oleada de visitantes se
encontraría con un login que no funciona, y esa primera impresión no se
repite.

**Cómo verificar un video así la próxima vez:** (1) ¿hay una cifra concreta
con fuente nombrada, o solo "los expertos dicen"? (2) ¿lo confirma alguien
que no sea quien lo cuenta? (3) ¿qué omite? — lo omitido suele ser lo más
revelador. Aquí omitió las descargas estancadas, que es el dato más fuerte,
y que quien lo cuenta vende cursos de esto.


---

## 🔗 LINKS

- **App en vivo:** https://sketch-send.com/
- **Repositorio:** https://github.com/jic51/drawing-app
- **Firebase Console:** https://console.firebase.google.com/project/sketchsend-d1976

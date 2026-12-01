# SketchSend — qué es, qué hace, y en qué punto está

> Última revisión: **2026-12-01**
>
> Este documento es el mapa del producto: qué queremos que sea, qué hace
> cada pieza, qué está hecho, qué está a medias y qué falta.
>
> Es distinto de `BACKLOG.md`, que es la lista de tareas pendientes. Aquí
> se explica **el porqué**; allí se apunta **el qué**.
>
> Si algo de aquí ya no es verdad, el documento está mal y hay que
> corregirlo. Un documento desactualizado hace más daño que no tenerlo.

---

## 1. En una frase

> **Un mensajero donde no se puede escribir: cada mensaje es un dibujo, y
> lo ves dibujarse trazo a trazo, a la velocidad a la que lo hicieron.**

Y una función encima: **todos reciben la misma pregunta cada día**, para
que nadie abra la app y se quede mirando un lienzo en blanco.

## 2. Para quién es

Las **tres o cinco personas a las que de verdad les mandarías un garabato**.
No es una red social, no hay seguidores, no hay muro público.

Se decidió el 2026-11-18 después de que un amigo de Jose preguntara **tres
veces** «¿para quién es, para niños, para artistas?». Que lo preguntara
tres veces no era culpa suya: la app no lo decía en ninguna parte.

## 3. Por qué existe

Mandar mensajes se volvió tan fácil que dejó de pesar. «¿Cómo estás?» /
«bien». Un dibujo te cuesta treinta segundos de atención de verdad, y
quien lo recibe **ve que te los gastaste**.

No resuelve un dolor. Nadie sufre por no poder mandar dibujos. Lo que hace
es **devolverle peso a mandar algo**, que es otra cosa — y conviene decirlo
así, porque inventarse un problema que no existe se nota.

## 4. Las tres decisiones que lo definen

Si se tocan, es otro producto:

| Decisión | Por qué |
|---|---|
| **No se escribe** | En cuanto se puede escribir, todo el mundo escribe y el dibujo pasa a ser un adorno. La única excepción es el saludo de bienvenida, porque una presentación necesita decir quién eres |
| **Se ve dibujarse, no terminado** | Es lo único que no tiene nadie más. Ver *cómo* alguien lo hizo —dónde empezó, dónde dudó, qué borró— cuenta algo que una imagen terminada no cuenta |
| **Desaparece a las 24 horas** | Quita la presión de que quede bien. Si se guarda, dibujas para la posteridad; si se borra, dibujas para esa persona |

---

## 5. Qué hay construido, y qué hace cada cosa

### 5.1 Dibujar

| Pieza | Qué hace | Estado |
|---|---|---|
| **Lienzo vertical** | Se ensancha de 9:16 a 4:5 cuando sobra pantalla. En un portátil usaba el 32% del ancho; ahora el 46% | ✅ |
| **Pincel con velocidad** | Más rápido, más fino. Calibrado para que el mismo gesto dé el mismo grosor en un móvil y en un monitor | ✅ |
| **Presión e inclinación** | Con Apple Pencil manda la presión, y se decide **una vez por trazo**: decidirlo en cada punto hacía escalones. La inclinación ensancha hasta un 60% | ✅ *(sin verificar en iPad real)* |
| **Arcoíris** | El color por defecto va cambiando mientras dibujas | ✅ |
| **Deshacer / rehacer** | Por tramos de trazo | ✅ |
| **Tope de 6.000 puntos** | No es un cupo elegido: Firestore corta el documento en 1 MB y cada punto ocupa ~147 B | ✅ (ver §7) |

### 5.2 La pregunta del día

| Pieza | Qué hace | Estado |
|---|---|---|
| **60 preguntas** | Una por día, la misma para todo el mundo. En `retos.js`, que cargan la app Y la landing | ✅ |
| **Corte del día** | A medianoche en RD (UTC-4), igual en todo el planeta. Con UTC a secas cambiaba a las 8 de la tarde | ✅ |
| **Sobre el lienzo** | Sale al abrir con el lienzo vacío y se va al primer trazo | ✅ |
| **Ideas sueltas** | Tras ~75 s parado, frases que cambian solas. Sin emojis | ✅ |

### 5.3 Enviar y recibir

| Pieza | Qué hace | Estado |
|---|---|---|
| **Carrusel de amigos** | A quién mandárselo, con punto de conectado | ✅ |
| **Bandeja de entrada** | Agrupada por día (Hoy / Ayer / Hace N días) | ✅ |
| **Replay al abrir** | Se dibuja delante de ti, a la velocidad original | ✅ |
| **Bandeja de salida** | Miniatura WebP de ~7 KB por envío, y si ya lo vieron. 21 veces menos que bajar los trazos | ✅ |
| **Caducidad 24 h** | Política TTL de Firestore | ✅ |
| **«Vieron tu dibujo»** | Aviso de vuelta, desde el servidor | ✅ |

### 5.4 Amistades

| Pieza | Qué hace | Estado |
|---|---|---|
| **Solicitudes** | Nacen pendientes; solo el destinatario acepta. Las reglas lo imponen | ✅ |
| **En vivo** | Eliminar a alguien le llega al otro sin recargar | ✅ |
| **Etiqueta NEW** | «Apareció desde tu última visita». Si se pierde lo guardado, no marca nada — fallar hacia «nada es nuevo» es lo correcto | ✅ |
| **Bloquear** | Deshace la amistad, borra lo que te mandó, y las reglas le impiden volver a escribirte o agregarte | ✅ |
| **Validación al escribir** | Dice si existe mientras tecleas, no después de aceptar | ✅ |

### 5.5 Compartir fuera

| Pieza | Qué hace | Estado |
|---|---|---|
| **Enlace `?view=`** | Cualquiera lo abre sin cuenta. **Es el motor viral** | ✅ |
| **Imagen .png** | Con la firma: logo arcoíris, avatar y @usuario | ✅ |
| **Vídeo 1080×1920** | A tu velocidad real; solo se acortan las pausas. MP4 | ✅ |
| **El vídeo se calcula, no se graba** | Cada cuadro se codifica con su marca de tiempo puesta por nosotros (`VideoEncoder`), y el MP4 se escribe a mano. Un atasco del navegador ya no puede entrar en el archivo | ✅ |
| **Bucle sin corte** | La duración lleva ciclos enteros del logo, así que al repetirse en TikTok el arcoíris no salta | ✅ |
| **Barra de descarga** | Con porcentaje real; se queda hasta terminar y acaba en verde | ✅ |
| **Una sola firma** | La misma función para imagen y vídeo: no pueden divergir | ✅ |
| **El fondo es del dibujo** | Se congela con el primer trazo. El lienzo, el .png, el vídeo y el enlace usan el mismo: un dibujo se ve como se dibujó, lo mire quien lo mire | ✅ |

### 5.6 La cuenta

| Pieza | Qué hace | Estado |
|---|---|---|
| **Entrar** | Google, o enlace mágico por correo | ✅ |
| **@usuario** | Obligatorio, validado en vivo | ✅ |
| **Avisos** | FCM; en iOS hace falta instalarla en la pantalla de inicio | ✅ |
| **Borrar tu cuenta** | Borra todo y **dice si algo no se pudo borrar** en vez de mentir | ✅ |
| **Dos idiomas** | Español e inglés, con prueba que caza textos a medio traducir | ✅ |
| **Primera vez** | Tres pantallas, saltables; la última enseña la pregunta de hoy | ✅ |

### 5.7 La landing

Titular, la pregunta de hoy de verdad, sección de preguntas con la **misma
animación que la app**, galería moderada, opiniones, contador y lista de
correo. ✅

### 5.8 Lo que no se ve

| Pieza | Qué hace |
|---|---|
| **28 pruebas automáticas** | En Chromium **y** WebKit. Cazan regresiones que a ojo no se ven: saltos del vídeo, textos a medio traducir, el grosor con lápiz. La del vídeo exporta un archivo de verdad y lo mide con `ffprobe` |
| **5 funciones de servidor** | Avisar de un dibujo, avisar de «lo vieron», emparejar cada cuenta nueva con @jose, el aviso diario y el correo de bienvenida |
| **Reglas de Firestore** | 12 colecciones. Lo privado es privado: comprobado en vivo sin sesión |
| **Archivos compartidos** | `retos.js` y `frase.js`: lo que tiene que verse igual en dos sitios **se comparte, no se copia** |
| **Registro de errores** | `_errors`, escribible sin sesión porque medio fallo interesante pasa antes de entrar |

---

## 6. En qué estamos trabajando ahora

| # | Qué | Por qué | Falta |
|---|-----|---------|-------|
| **B1** | **Dibujo de bienvenida** | Quien entra se encuentra algo esperando. Enseña la app en vez de explicarla | **Que Jose lo dibuje** (Ajustes → Guardar como bienvenida) |
| **A3** | **Correo de bienvenida** | Quien se registra y no recibe nada no vuelve | Elegir por dónde se mandan los correos: es una cuenta a nombre de Jose |
| **D3** | **Aviso diario** | Es lo que convierte «una app bonita» en «una app a la que vuelves» | Decidir si por defecto está encendido |
| — | **Verificar lo de las últimas semanas** | Hay mucho construido sin confirmar en la app de verdad | Jose |

---

## 7. Lo que falta, por orden

### 🔴 Antes de enseñársela a desconocidos

| # | Qué | Por qué bloquea |
|---|-----|-----------------|
| **E1** | **La amistad no se comprueba al enviar** — solo en el cliente | Cualquiera con tu uid puede mandarte un dibujo saltándose el navegador. Pide IDs `uidA_uidB` y migrar datos vivos: es el de más riesgo |
| **R2** | **Hay que crear cuenta antes de poder dibujar** | Alguien le dijo a Jose que «dar tantos clics le dio pereza» y no la abrió. Hoy son: 3 s de splash forzados → login → Google o correo → elegir nombre → por fin el lienzo |

### 🟡 Antes de que haya gente de verdad

| # | Qué |
|---|-----|
| **R-a…R-d** | El replay: botones dentro, tocar para repetir, firma de quien lo mandó, envío privado |
| **N4** | Los emojis de la interfaz a iconos SVG (Lucide). Un emoji lo pinta el sistema: se ve distinto en cada aparato |
| **N3** | El tirón del logo del splash. **No reproducido** |
| — | **Comprimir los trazos** | 6.000 puntos es el límite de 1 MB a 147 B por punto. Empaquetado bajaría a ~15 B → 50.000 puntos. Solo hace falta si entra una clase de dibujo. Mismo riesgo que E1: cambia el formato de los datos |

### 🟢 Más adelante

Clases y profesores (§8) · SketchSend Pro · galería pública · agrupar la
bandeja por persona además de por día.

---

## 8. Cómo gana dinero (resumen)

El detalle está en `MONETIZACION.md`. Lo esencial:

**Nunca se cobra** por dibujar, enviar, recibir ni tener amigos: una app de
mensajes sin tus amigos dentro no sirve ni regalada.

| Vía | Aritmética |
|---|---|
| **Clases y profesores** 🏆 | 9 profesores × 10 €/mes = 90 €/mes. Contra 1.000 usuarios × 3% × 3 €. Conseguir 9 profesores es un problema muy distinto |
| **Pro** | Vídeo sin marca, dibujos permanentes, pinceles. 3 €/mes |
| **La marca del vídeo** | Gana dinero **y** trae gente: quien no paga hace publicidad |

⚠️ **Menores**: una clase son niños. El diseño de Jose ya esquiva casi
todo (el alumno no crea cuenta ni da correo), pero eso hay que mantenerlo
a propósito y escribirlo, no que pase por accidente.

---

## 9. Cómo se decide aquí

Normas que salieron de equivocarse, no de un manual:

1. **Si algo tiene que verse igual en dos sitios, se comparte, no se copia.** Pasó cuatro veces: el nombre de usuario, la etiqueta `.WEBM`, las dos firmas, las preguntas. Ver `ESTANDARES.md`.
2. **Medir antes de opinar.** El lienzo usaba el 32% del ancho; el vídeo tenía un atasco de 3,3 s. Ninguna de las dos se sabía hasta medirla.
3. **Un arreglo sin prueba se deshace en tres sesiones.** Y la prueba se comprueba contra el fallo original: si no falla sin el arreglo, no prueba nada.
4. **Fallar hacia el lado seguro.** Si se pierde lo guardado, que no salga nada como nuevo. Si una regla revienta, que deniegue.
5. **No mentir sobre lo que pasó.** Borrar la cuenta decía «listo» aunque fallara. Eso no es un fallo: es mentir.
6. **Lo que no está verificado por una persona no está hecho.**

---

## 10. Los números de hoy

| | |
|---|---|
| Usuarios | ~17 |
| Dibujos enviados en total | 301 |
| Pruebas automáticas | 28, en dos motores |
| Líneas de la app | ~8.700 (un solo archivo, a propósito) |
| Coste de Firebase | 0 € — el plan gratuito sobra de lejos |
| Dominio | `sketch-send.com`, con `www` |

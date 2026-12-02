# El correo de bienvenida — cómo montarlo

> El código ya está hecho. Lo que falta es una cuenta a tu nombre, porque
> Firebase no manda correos: hace falta un servicio que los firme con tu
> dominio. Si no, acaban en spam o salen desde tu dirección personal.
>
> **Unos 20 minutos**, y 3.000 correos al mes gratis.
>
> ⚠️ **Mientras no hagas esto, no pasa nada malo EN LA APP**: la función
> comprueba si hay clave y, si no la hay, no manda nada. Las cuentas se
> crean igual. Un correo que no sale no puede impedir que alguien entre.
>
> 🔴 **Pero sí bloquea el despliegue de las DEMÁS funciones.** `correoBienvenida`
> declara la clave como secreto, y `firebase deploy --only functions` se
> para en seco si el secreto no existe — se lleva por delante al aviso
> diario, que no tiene nada que ver. Si no quieres montar esto todavía,
> despliega el resto sin ella:
>
> ```bash
> firebase deploy --only functions:avisoDiario,functions:sendSketchNotification,functions:notifySketchViewed,functions:emparejarConCreador
> ```

---

## Paso 0 — ¿En qué punto estás?

Jose: *«intenté hacerlo otra vez pero no creo que funcionó»*. Antes de
repetir nada, estos tres comandos dicen exactamente dónde te quedaste. Son
de solo lectura: no cambian nada.

### a) ¿Está encendido el Secret Manager?

```bash
firebase functions:secrets:access RESEND_API_KEY
```

| Lo que sale | Qué significa | Dónde seguir |
|---|---|---|
| Una clave que empieza por `re_` | **Todo listo** hasta el paso 5 | Paso 6 |
| `Secret Manager API has not been used...` | El Secret Manager está **apagado** | Paso 4 |
| `NOT_FOUND` o `Secret ... not found` | API encendida, pero **no guardaste la clave** | Paso 5 |
| `Permission denied` | No has entrado: `firebase login` | Paso 5 |

### b) ¿Qué funciones hay subidas de verdad?

```bash
firebase functions:list
```

Busca `correoBienvenida` en la lista. **Si no aparece, no existe**, aunque
el código esté en GitHub. Subir el código a `main` no despliega nada.

### c) ¿El dominio está verificado en Resend?

Eso solo se ve en **https://resend.com/domains**. Los tres registros tienen
que estar en **verde / Verified**. Si están en gris o rojo, el paso 2 no
está terminado y los correos irían a spam aunque todo lo demás funcione.

> ⚠️ **El error más fácil de cometer:** hacer el paso 5
> (`functions:secrets:set`) **antes** del paso 4 (encender el Secret
> Manager). Falla con un 403, y como el mensaje habla de una URL larga de
> Google es fácil pensar que se guardó igual. No se guardó.

---

## Paso 1 — Crear la cuenta

1. Entra en **https://resend.com** y regístrate.
2. No hace falta tarjeta.

**Qué debe salir:** el panel de Resend con tu correo arriba a la derecha.

---

## Paso 2 — Verificar `sketch-send.com`

Esto es lo que hace que tus correos **lleguen a la bandeja de entrada y no
a spam**. Sin esto funciona, pero la mitad se pierde.

1. En Resend: **Domains** → **Add Domain**.
2. Escribe **`sketch-send.com`** (sin `www`, sin `https://`).
3. Elige la región más cercana. Para República Dominicana, **us-east-1**.
4. Resend te enseña **tres registros DNS**. Son del tipo `TXT`, `MX` y
   `TXT` otra vez (SPF, DKIM y DMARC).

Ahora en **Cloudflare**, en la misma pantalla donde pusiste el CNAME de
`www`:

5. Por cada uno de los tres, **Add record**, copiando **Type**, **Name** y
   **Content** exactamente como los da Resend.
6. ⚠️ **Proxy status: DNS only** (la nube gris, no la naranja). Con el
   proxy encendido, Resend no los ve.

**Qué debe salir:** en Resend, los tres registros en **verde / Verified**.
Tarda entre unos minutos y una hora. El botón **Verify DNS Records** lo
comprueba cuando quieras.

> **Si uno se queda en rojo:** casi siempre es que Cloudflare añadió el
> dominio al final del nombre dos veces. Mira cómo quedó guardado: si
> Resend pide `resend._domainkey` y Cloudflare enseña
> `resend._domainkey.sketch-send.com`, está bien; si enseña
> `resend._domainkey.sketch-send.com.sketch-send.com`, está mal.

---

## Paso 3 — La clave

1. En Resend: **API Keys** → **Create API Key**.
2. Nombre: `sketchsend-funciones`. Permiso: **Sending access**.
3. Copia la clave. Empieza por **`re_`**.

⚠️ **Se ve una sola vez.** Si cierras la ventana, crea otra.
⚠️ **No la pegues en el chat, ni en un archivo del repo, ni en el código.**
El paso siguiente la guarda donde tiene que estar.

---

## Paso 4 — Encender el Secret Manager

⚠️ **Este paso faltaba en el documento y es el que hizo fallar el despliegue
del 2026-12-02.** El error era:

```
Error: ... Secret Manager API has not been used in project
sketchsend-d1976 before or it is disabled.
```

Las claves no se guardan en Firebase sino en el Secret Manager de Google, y
viene apagado. Es gratis y es un clic:

**https://console.developers.google.com/apis/api/secretmanager.googleapis.com/overview?project=sketchsend-d1976**

Botón **ENABLE / HABILITAR**. Luego **espera un par de minutos**: tarda en
propagarse y si lo intentas enseguida vuelve a dar 403.

---

## Paso 5 — Dársela a Firebase

En la terminal, dentro del repo:

```bash
firebase functions:secrets:set RESEND_API_KEY
```

Te pide el valor: **pega la clave `re_...`** y Enter. No se ve mientras la
escribes, es normal.

**Qué debe salir:** `✔ Created a new secret version projects/.../RESEND_API_KEY/versions/1`

Comprobar que quedó:

```bash
firebase functions:secrets:access RESEND_API_KEY
```
Debe imprimir tu clave. Si dice que no existe, repite el paso.

---

## Paso 6 — Desplegar

```bash
firebase deploy --only functions
```

**Qué debe salir:** entre las funciones, **`correoBienvenida`** como
`Successful create operation`.

> Si avisa de que la función necesita acceso al secreto, di que sí.

---

## Paso 7 — Probarlo de verdad

Esto es lo único que confirma que funciona:

1. Ventana privada → **sketch-send.com/app** → crea una cuenta nueva con
   un correo tuyo distinto.
2. **Debe llegarte el correo en menos de un minuto.**
3. Míralo también en **spam**. Si llegó a spam, el paso 2 no está
   completo: vuelve a Resend y mira si los tres registros siguen verdes.

Si no llega:

```bash
firebase functions:log --only correoBienvenida
```

Los mensajes dicen exactamente qué pasó:

| Lo que dice el registro | Qué significa |
|---|---|
| `sin RESEND_API_KEY, no se manda nada` | El paso 5 no se aplicó. Vuelve a desplegar |
| `la cuenta no tiene correo` | Entró con un método sin correo. No es un fallo |
| `Resend respondió 403` | El dominio no está verificado: paso 2 |
| `Resend respondió 422` | La dirección de `from` no es del dominio verificado |
| `enviado a jo***@...` | Salió bien. Si no llegó, mira en spam |

---

## Qué dice el correo

Uno solo, al registrarse. **No hay boletín ni «te echamos de menos»**: si
algún día los hay, serán otra decisión y con forma de darse de baja.

Sale **en el idioma en que la persona estaba usando la app**, y dice tres
cosas:

1. Qué es SketchSend, en dos frases.
2. Que hay una pregunta nueva cada día, con el enlace.
3. Tres cosas que ayudan al principio: con una persona ya funciona · no
   tiene que quedar bien · instálala para que te avise.

Y termina invitando a **responder a ese correo**, que va a
`hello@sketch-send.com`. Con 17 usuarios, cada respuesta vale más que
cualquier análisis.

---

## Lo que cuesta

| | |
|---|---|
| Resend | 3.000 correos/mes y 100/día gratis |
| Cuándo te quedarías corto | A unos 100 registros al día |
| Qué pasa si te pasas | Resend deja de mandar hasta el mes siguiente. **No se rompe nada en la app** |

---

## Si algún día cambias de servicio

Todo lo de Resend está en **un solo sitio**: `exports.correoBienvenida` en
`functions/index.js`. Son la URL, la cabecera de autorización y el cuerpo
en JSON. Cambiar a otro proveedor es cambiar esas tres cosas; el texto del
correo y cuándo se manda no se tocan.

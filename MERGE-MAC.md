# Publicar la web desde el MacBook (Terminal)

> Lo mismo que `MERGE-WINDOWS.md` pero en el Mac, y **empezando por
> encontrar la carpeta**.
>
> **La web se publica sola** al subir a `main`: hay una acción de GitHub que
> la sube a `sketch-send.com`. **Las funciones NO**: eso va al final y está
> pendiente desde hace días.
>
> Comprobado el 2026-12-02 antes de escribir esto: el merge entra **sin
> conflictos**. Unos 5 minutos.

---

## Lo que va a entrar

Dos commits que hoy no están en `sketch-send.com`:

| | |
|---|---|
| `193fb56` | El enlace: un logo, el idioma de quien lo abre, el dibujo entero |
| `de79468` | Cada pestaña enseña lo suyo, y el texto pegado al dibujo |

---

## Paso 0 — Abre la Terminal

`Cmd + Espacio` → escribe `Terminal` → Enter.

---

## Paso 1 — Encontrar la carpeta

Primero el sitio de siempre:

```bash
ls ~/drawing-app
```

**Si lista archivos** (`index.html`, `app`, `functions`…) → ya la tienes, ve
al Paso 2.

**Si dice `No such file or directory`**, búscala. Esto mira dentro de tu
usuario y no tarda:

```bash
find ~ -maxdepth 4 -type d -name "drawing*" -not -path "*/node_modules/*" 2>/dev/null
```

**Si tampoco sale nada**, búscala por un archivo que solo existe en este
repositorio (tarda un par de minutos):

```bash
find ~ -name "sketchsendv14.html" -not -path "*/node_modules/*" 2>/dev/null
```

La carpeta del repositorio es la que **contiene** `app`, no la `app` misma.
Si te sale `/Users/tu/algo/drawing-app/app/sketchsendv14.html`, la buena es
`/Users/tu/algo/drawing-app`.

**Si no aparece por ningún lado**, descárgalo de cero. No pierdes nada: todo
está en GitHub.

```bash
cd ~
git clone https://github.com/jic51/drawing-app.git
```

> Si dice que `git` no existe, el Mac te ofrecerá instalarlo solo: acepta,
> espera, y repite.

---

## Paso 2 — Métete en la carpeta

```bash
cd ~/drawing-app
```

> Si la encontraste en otro sitio, usa esa ruta.

Comprueba que es la correcta:

```bash
git remote -v
```

**Qué debe salir:** dos líneas con `jic51/drawing-app`.

**Si dice `not a git repository`** → carpeta equivocada. Vuelve al Paso 1.

---

## Paso 3 — Mira si tienes cambios tuyos sin guardar

```bash
git status --short
```

**Si no sale nada** → perfecto, Paso 4.

**Si salen archivos** (una vez fue `functions/package.json`), apártalos para
que no bloqueen el merge:

```bash
git stash
```

> No se pierden: `git stash pop` los devuelve cuando quieras. Esto es justo
> lo que te falló la primera vez.

---

## Paso 4 — Trae lo nuevo de GitHub

```bash
git fetch origin
```

**Qué debe salir:** líneas con `-> origin/main` y
`-> origin/claude/sharp-hamilton-JPQNj`.

> ⚠️ `git fetch`, **no** `git pull`. `git pull origin main` no actualiza la
> otra rama, y por eso una vez el merge no encontró nada que fusionar.

---

## Paso 5 — Ponte en `main`

```bash
git checkout main
git pull origin main
```

Comprueba dónde estás:

```bash
git branch --show-current
```

**Debe decir `main`.** Si dice otra cosa, no sigas.

---

## Paso 6 — El merge

```bash
git merge origin/claude/sharp-hamilton-JPQNj
```

**Qué debe salir:** una lista de archivos con `+` y `-`, acabando en algo
como `6 files changed`.

**Lo que NO debe salir:** la palabra `CONFLICT`. Está comprobado que no
sale; si saliera, **para y mándame el mensaje exacto**. No lo toques a mano.

---

## Paso 7 — Subirlo (esto es lo que publica)

```bash
git push origin main
```

**Qué debe salir:** `d85eebd..de79468  main -> main`

**Si dice `Permission denied (publickey)`** → la llave SSH. Mira el remoto:

```bash
git remote -v
```

Debe poner `git@github.com:jic51/drawing-app.git`. Si falla, comprueba la
llave:

```bash
ssh -T git@github.com
```

Debe decir `Hi jic51! You've successfully authenticated`.

---

## Paso 8 — Comprobar que se publicó

Entra en **https://github.com/jic51/drawing-app/actions**.

> ⚠️ Vas a ver **dos** despliegues por cada subida: «Deploy to GitHub Pages»
> y «pages build and deployment». Es un lío pendiente de arreglar.
> **Basta con que UNO salga verde.**
>
> El 1 de diciembre el primero salió rojo por un fallo pasajero de GitHub
> (*«Fetching artifact metadata failed… re-run at a later time»*) y el
> segundo publicó bien. Si solo falla el primero, **la web está publicada
> igual**.

Luego abre **sketch-send.com/app** y recarga. No hace falta borrar la caché:
el HTML siempre va a buscar la versión nueva.

---

## Paso 9 — Qué mirar para saber que cambió

- [ ] **Bandeja → pestaña «Enviados»**: ahora enseña **solo** lo enviado.
      Antes salían las dos listas pegadas una debajo de otra en las dos
      pestañas. Este es el más fácil de ver.
- [ ] **Abre un enlace `?view=` en el ordenador**: el texto a la izquierda
      **pegado** al dibujo, y el dibujo ocupando casi todo el alto.
- [ ] **Un solo logo** en el enlace: el de arriba. Dentro del dibujo ya no
      hay.
- [ ] **Toca «Send your own drawing»**: una sola página, y **atrás te
      devuelve el dibujo**.

---

# Las funciones — aparte, y sigue pendiente

El merge sube la web, **no** las funciones del servidor. Hay dos escritas y
subidas a `main` que **todavía no existen en Firebase**:

- `avisoDiario` — el recordatorio diario de la pregunta
- `correoBienvenida` — el correo al registrarse

🔴 **Pero `firebase deploy --only functions` a secas FALLA** mientras no
montes lo de Resend. Pasó el 2026-12-02:

```
Error: ... Secret Manager API has not been used in project
sketchsend-d1976 before or it is disabled.
```

`correoBienvenida` declara la clave de Resend como secreto, y el despliegue
se para en seco si el secreto no existe — llevándose por delante al aviso
diario, que no tiene nada que ver con el correo.

**Para subir todo MENOS el correo** (es lo que quieres hoy):

```bash
firebase deploy --only functions:avisoDiario,functions:sendSketchNotification,functions:notifySketchViewed,functions:emparejarConCreador
```

**Qué debe salir:** `avisoDiario` como `Successful create operation`, y las
otras tres como `Successful update operation`.

Cuando algún día montes el correo (`CORREO.md`, unos 20 minutos), entonces
sí:

```bash
firebase deploy --only functions
```

> Si `firebase` no existe:
> ```bash
> sudo npm install -g firebase-tools
> firebase login
> ```
> (La contraseña que pide `sudo` es la de tu Mac.)
>
> Y para el correo hace falta encender además el **Secret Manager** de
> Google, que viene apagado. Está en `CORREO.md`.

Los pasos largos con todas las comprobaciones están en `DEPLOY.md`.

---

## Si algo sale mal

| Lo que dice | Qué pasa |
|---|---|
| `not a git repository` | Carpeta equivocada: Paso 1 |
| `Your local changes would be overwritten` | Paso 3: `git stash` |
| `CONFLICT` | Para y mándame el mensaje. No lo toques |
| `Permission denied (publickey)` | Paso 7: comprueba la llave SSH |
| `Updates were rejected` | `git pull origin main` y repite el Paso 7 |
| Una acción roja en GitHub | Mira si la OTRA salió verde (Paso 8) |

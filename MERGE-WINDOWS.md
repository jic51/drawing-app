# Publicar la web desde Windows (PowerShell)

> Lo mismo que `MERGE-MAC.md` pero en PowerShell, y **empezando por encontrar la
> carpeta**, que es donde se te cerró la consola.
>
> **La web se publica sola** al subir a `main`. Las funciones NO: eso va al
> final.
>
> Cada paso trae **qué debe salir**. Si lo que sale no se parece, párate ahí
> y mándame la línea entera.

---

## Paso 0 — Abre PowerShell

Tecla Windows → escribe `powershell` → Enter.

⚠️ **No uses el «Símbolo del sistema» (cmd)**. Los comandos de abajo son de
PowerShell.

---

## Paso 1 — Encontrar la carpeta

Primero el sitio de siempre:

```powershell
Test-Path "$HOME\drawing-app"
```

**Si sale `True`** → ya la tienes, ve al Paso 2 con esa ruta.

**Si sale `False`**, búscala. Esto mira dentro de tu usuario hasta tres
niveles y no tarda:

```powershell
Get-ChildItem -Path $HOME -Recurse -Depth 3 -Directory -Filter "drawing*" -ErrorAction SilentlyContinue | Select-Object FullName
```

**Si tampoco sale nada**, búscala por un archivo que solo está en este
repositorio (tarda más, un par de minutos):

```powershell
Get-ChildItem -Path $HOME -Recurse -Filter "sketchsendv14.html" -ErrorAction SilentlyContinue | Select-Object -First 3 Directory
```

La carpeta del repositorio es la que **contiene** `app`, no la `app` misma.
Si te sale `C:\Users\tu\algo\drawing-app\app`, la buena es
`C:\Users\tu\algo\drawing-app`.

**Si no aparece por ningún lado**, descárgalo de cero (no pierdes nada, todo
está en GitHub):

```powershell
cd $HOME
git clone https://github.com/jic51/drawing-app.git
```

> Si dice que `git` no existe: instálalo desde
> https://git-scm.com/download/win, **cierra PowerShell y ábrelo de nuevo**,
> y repite.

---

## Paso 2 — Métete en la carpeta

```powershell
cd "$HOME\drawing-app"
```

> Si la encontraste en otro sitio, usa esa ruta entre comillas.

Comprueba que es la correcta:

```powershell
git remote -v
```

**Qué debe salir:** dos líneas con `jic51/drawing-app`.

**Si dice `not a git repository`** → estás en la carpeta equivocada. Vuelve
al Paso 1.

---

## Paso 3 — Mira si tienes cambios tuyos sin guardar

```powershell
git status --short
```

**Si no sale nada** → perfecto, Paso 4.

**Si salen archivos**, guárdalos a un lado para que no bloqueen el merge:

```powershell
git stash
```

> No se pierden: `git stash pop` los devuelve. Esto es justo lo que te falló
> la primera vez.

---

## Paso 4 — Trae lo nuevo de GitHub

```powershell
git fetch origin
```

**Qué debe salir:** líneas con `-> origin/main` y
`-> origin/claude/sharp-hamilton-JPQNj`.

> ⚠️ `git fetch`, **no** `git pull`. `git pull origin main` no actualiza la
> otra rama, y por eso una vez el merge no encontró nada que fusionar.

---

## Paso 5 — Ponte en `main`

```powershell
git checkout main
git pull origin main
```

Comprueba dónde estás:

```powershell
git branch --show-current
```

**Debe decir `main`.** Si dice otra cosa, no sigas.

---

## Paso 6 — El merge

```powershell
git merge origin/claude/sharp-hamilton-JPQNj
```

**Qué debe salir:** una lista de archivos con `+` y `-`.

**Lo que NO debe salir:** la palabra `CONFLICT`. Si sale, **para y mándame
el mensaje exacto**. No lo arregles a mano.

---

## Paso 7 — Subirlo (esto publica)

```powershell
git push origin main
```

**Qué debe salir:** algo como `d85eebd..193fb56  main -> main`.

**Si dice `Permission denied (publickey)`** → es la llave SSH. Mira el
remoto:

```powershell
git remote -v
```

Si pone `git@github.com:...` y falla, prueba a cambiarlo a HTTPS:

```powershell
git remote set-url origin https://github.com/jic51/drawing-app.git
```

y repite el push (te pedirá usuario y un **token**, no la contraseña).

---

## Paso 8 — Comprobar que se publicó

Entra en **https://github.com/jic51/drawing-app/actions**.

> ⚠️ Vas a ver **dos** despliegues por cada subida: «Deploy to GitHub Pages»
> y «pages build and deployment». Es un lío que tenemos pendiente de
> arreglar. **Basta con que UNO salga verde.**
>
> El 1 de diciembre el primero salió rojo por un fallo pasajero de GitHub
> (*«Fetching artifact metadata failed… re-run at a later time»*) y el
> segundo publicó bien. Si solo falla el primero, **la web está publicada
> igual**.

Luego abre **sketch-send.com/app** en el móvil y recarga. No hace falta
borrar la caché.

---

## Paso 9 — Qué mirar para saber que cambió

- [ ] **Bandeja → pestaña «Enviados»**: ahora enseña **solo** lo enviado. Antes
      salían las dos listas pegadas una debajo de otra en las dos pestañas.
- [ ] **Abre un enlace `?view=` en el ordenador**: el texto a la izquierda,
      pegado al dibujo, y el dibujo ocupando casi todo el alto.
- [ ] **Un solo logo** en el enlace: el de arriba. Dentro del dibujo ya no hay.
- [ ] **Toca «Send your own drawing»**: una sola página, y **atrás te
      devuelve el dibujo**.

---

# Las funciones — aparte, y esto sigue pendiente

El merge sube la web, **no** las funciones del servidor. Hay dos sin
desplegar: `avisoDiario` (el recordatorio diario) y `correoBienvenida`.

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

```powershell
firebase deploy --only functions:avisoDiario,functions:sendSketchNotification,functions:notifySketchViewed,functions:emparejarConCreador
```

**Qué debe salir:** `avisoDiario` como `Successful create operation`, y las
otras tres como `Successful update operation`.

Cuando algún día montes el correo (`CORREO.md`, unos 20 minutos), entonces
sí:

```powershell
firebase deploy --only functions
```

> Si `firebase` no existe:
> ```powershell
> npm install -g firebase-tools
> firebase login
> ```
>
> Y para el correo hace falta encender además el **Secret Manager** de
> Google, que viene apagado. Está en `CORREO.md`.

Los pasos largos con todas las comprobaciones están en `DEPLOY-WINDOWS.md`.

---

## Si algo sale mal

| Lo que dice | Qué pasa |
|---|---|
| `not a git repository` | Carpeta equivocada: Paso 1 |
| `Your local changes would be overwritten` | Paso 3: `git stash` |
| `CONFLICT` | Para y mándame el mensaje |
| `Permission denied (publickey)` | Paso 7, cambiar a HTTPS |
| `Updates were rejected` | `git pull origin main` y repite el Paso 7 |
| Una acción roja en GitHub | Mira si la OTRA salió verde (Paso 8) |

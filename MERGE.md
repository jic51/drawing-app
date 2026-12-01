# Publicar la web — fusionar a `main`

> Escrito el 2026-12-01.
>
> **La web se publica sola** al subir a `main`: hay una acción de GitHub que
> la sube a `sketch-send.com`. Esto es solo el merge.
>
> **Las funciones NO.** Van aparte y están al final.
>
> Comprobado antes de escribir esto: el merge entra **sin conflictos**.
> Unos 5 minutos.

---

## Lo que va a entrar

Cuatro commits que hoy no están en `sketch-send.com`:

| | |
|---|---|
| `48f98d6` | El correo de bienvenida con Resend y el aviso diario |
| `5e870cc` | El vídeo cuadro a cuadro, el fondo del dibujo, el bug del tema |
| `55a6ac5` | Las pruebas del vídeo, corregidas |
| `c44df6b` | Barra de descarga, barras de Android, carrusel de amigos |

---

## Paso 0 — Abre la terminal en la carpeta del repo

```bash
cd ~/drawing-app
```

**Si dice `No such file or directory`**, búscala:

```bash
find ~ -name "sketchsendv14.html" -not -path "*/node_modules/*" 2>/dev/null
```

La carpeta del repo es la que contiene `app/`.

**Qué debe salir:** el `cd` no dice nada. Eso es que fue bien.

---

## Paso 1 — Mira si tienes cambios tuyos sin guardar

```bash
git status --short
```

**Si no sale nada** → perfecto, ve al paso 2.

**Si salen archivos** (la última vez fue `functions/package.json`), guárdalos
a un lado para que no bloqueen el merge:

```bash
git stash
```

> No se pierden: `git stash pop` los devuelve cuando quieras. Esto es justo
> lo que falló la otra vez.

---

## Paso 2 — Trae lo nuevo de GitHub

```bash
git fetch origin
```

**Qué debe salir:** unas líneas con `-> origin/main` y
`-> origin/claude/sharp-hamilton-JPQNj`.

> ⚠️ `git fetch`, no `git pull`. `git pull origin main` **no** actualiza la
> otra rama, y por eso la otra vez el merge no encontraba nada que fusionar.

---

## Paso 3 — Ponte en `main`

```bash
git checkout main
git pull origin main
```

**Qué debe salir:** `Switched to branch 'main'` y luego `Already up to date`
o unos archivos actualizados.

Comprueba dónde estás:

```bash
git branch --show-current
```

Debe decir **`main`**. Si dice otra cosa, no sigas.

---

## Paso 4 — El merge

```bash
git merge origin/claude/sharp-hamilton-JPQNj
```

**Qué debe salir:** una lista de archivos con `+` y `-`, terminando en algo
como `14 files changed`.

**Lo que NO debe salir:** la palabra `CONFLICT`. Está comprobado que no sale,
pero si saliera, **para aquí y mándame el mensaje exacto**. No intentes
arreglarlo a mano.

---

## Paso 5 — Subirlo (esto es lo que publica)

```bash
git push origin main
```

**Qué debe salir:** `76a834b..c44df6b  main -> main`

---

## Paso 6 — Esperar a que se publique

Entra en:

**https://github.com/jic51/drawing-app/actions**

Verás «Deploy to GitHub Pages» con un punto amarillo. **Tarda 1-2 minutos** y
se pone verde.

**Si sale rojo**, ábrelo y mándame lo que diga.

---

## Paso 7 — Comprobar que de verdad cambió

Abre **sketch-send.com/app** en el móvil y recarga.

> El HTML va siempre a buscar la versión nueva, así que con recargar basta;
> no hace falta borrar la caché.

Tres cosas que se ven al instante y que **antes no estaban**:

- [ ] **Las barras de arriba y abajo del móvil ya no son moradas.** Siguen al
      tema de la app. Esta es la más fácil de ver: si siguen moradas, no se
      publicó.
- [ ] **Dibuja algo y cambia de tema (dark/light).** El dibujo **no**
      desaparece. Antes tenías que deshacer para recuperarlo.
- [ ] **Guardar → Vídeo.** La barra de porcentaje **no da tirones** al
      avanzar, y el vídeo sale bastante más rápido que antes.

Si las tres se cumplen, está publicado.

---

# Las funciones — esto es aparte

El merge sube la web, pero **no** sube las funciones del servidor, y en estos
commits hay dos nuevas:

- `avisoDiario` — el recordatorio diario de la pregunta
- `correoBienvenida` — el correo al registrarse

Mientras no las despliegues, **no pasa nada malo**: las cuentas se crean
igual y los avisos de dibujo siguen funcionando. Simplemente esas dos no
existen todavía.

Para subirlas:

```bash
firebase deploy --only functions
```

**Qué debe salir:** entre las funciones, `avisoDiario` y `correoBienvenida`
como `Successful create operation`.

> `correoBienvenida` necesita una clave de Resend para mandar nada. Sin ella
> **no falla**: comprueba si hay clave y, si no, no manda y se queda ahí. Los
> pasos para montarlo están en `CORREO.md`, y se pueden hacer otro día.

Los pasos largos con todas las comprobaciones están en `DEPLOY.md` (Mac) y
`DEPLOY-WINDOWS.md` (Windows).

---

## Si algo sale mal

| Lo que dice | Qué pasa |
|---|---|
| `Your local changes would be overwritten` | Paso 1: `git stash` |
| `CONFLICT` | Para y mándame el mensaje. No lo toques |
| `Permission denied (publickey)` | La llave SSH. El remoto debe ser `git@github.com:jic51/drawing-app.git` — míralo con `git remote -v` |
| `Updates were rejected` | Alguien subió algo antes: `git pull origin main` y repite el paso 5 |
| La acción sale roja | Ábrela en GitHub y mándame el error |

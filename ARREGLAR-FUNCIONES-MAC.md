# Dejar las funciones funcionando — desde el Mac, paso a paso

> Escrito el 2026-12-03, después de que el despliegue fallara dos veces en
> Windows.
>
> **Haz un paso, mira lo que sale, y solo entonces pasa al siguiente.** Si
> algo no se parece a lo que dice aquí, párate y mándame la línea entera.

---

## Qué pasó, en una frase

El despliegue no fallaba por el correo: fallaba porque en Windows había un
**`package-lock.json` viejo** en `functions/` que no cuadraba con
`package.json`. Es lo que quedó de aquel cambio local que guardamos con
`git stash` hace días — y como `.gitignore` tiene `package-lock.json`, ni el
stash se lo llevó ni `git status` lo enseñaba nunca.

En el Mac puede estar igual o no. Los pasos 5 y 6 lo resuelven en los dos
casos.

---

# PARTE A — El repositorio

## Paso 1 — Ir a la carpeta

```bash
cd ~/drawing-app && pwd
```

**Debe salir:** `/Users/jicv_91/drawing-app`

> Si dice `No such file or directory`, búscala:
> `find ~ -maxdepth 4 -type d -name "drawing-app" 2>/dev/null`

---

## Paso 2 — Confirmar que es el repositorio bueno

```bash
git remote -v
```

**Debe salir:** dos líneas con `jic51/drawing-app`.

---

## Paso 3 — Traer lo nuevo y fusionar

```bash
git fetch origin
```

```bash
git checkout main
```

```bash
git pull origin main
```

```bash
git merge origin/claude/sharp-hamilton-JPQNj
```

**Debe salir:** una lista de archivos con `+` y `-`.
**NO debe salir:** la palabra `CONFLICT`.

```bash
git push origin main
```

**Debe salir:** algo como `caf74b6..448648d  main -> main`

> Esto publica la web con R2 (dibujar sin cuenta). Las funciones van aparte,
> de la Parte C en adelante.

---

# PARTE B — Comprobar qué hay en `functions/`

## Paso 4 — Mirar si el Mac tiene el mismo problema

```bash
ls -la functions/package-lock.json
```

- **`No such file or directory`** → el Mac está limpio. **Sáltate el paso 5
  y haz solo el 6.**
- **Sale un archivo** → puede ser el culpable. Míralo:

```bash
grep -m 4 '"firebase-admin"\|"firebase-functions"' functions/package-lock.json
```

Y compáralo con lo que pide el proyecto:

```bash
cat functions/package.json
```

`package.json` pide **`firebase-admin ^13`** y **`firebase-functions ^6`**.
Si el lock habla de **14** o de **7**, es el culpable.

---

## Paso 5 — Barrer lo viejo

```bash
rm -f functions/package-lock.json
```

```bash
rm -rf functions/node_modules
```

**No debe salir nada.** Ninguno de los dos está en git, así que no se pierde
nada: se vuelven a generar en el paso siguiente.

---

## Paso 6 — Instalar limpio

```bash
cd functions && npm install && cd ..
```

**Debe salir:** `added N packages in Xs`.

Comprobarlo:

```bash
cd functions && npm ls firebase-admin firebase-functions --depth=0 ; cd ..
```

**Debe salir** algo como:

```
├── firebase-admin@13.x.x
└── firebase-functions@6.x.x
```

⚠️ **Si sale 14.x o 7.x, párate y mándamelo.** Eso significaría que
`package.json` cambió y hay que mirarlo antes de desplegar.

> Verás un aviso de que `firebase-functions` está desactualizado. **No lo
> actualices ahora**: ellos mismos avisan de que hay cambios que rompen
> cosas, y este no es el momento.

---

# PARTE C — La clave de Resend

## Paso 7 — Comprobar que la clave está guardada

```bash
firebase functions:secrets:access RESEND_API_KEY
```

| Lo que sale | Qué significa |
|---|---|
| Una clave que empieza por `re_` | ✅ Perfecto, sigue al paso 8 |
| `NOT_FOUND` | Falta guardarla: `firebase functions:secrets:set RESEND_API_KEY` |
| `Secret Manager API has not been used` | Enciéndelo (ver `CORREO.md`) |

> En Windows ya se guardó bien —el registro decía
> `Granted roles/secretmanager.secretAccessor`—, así que esto debería salir
> a la primera.

---

# PARTE D — Desplegar

## Paso 8 — Ver qué funciones existen hoy

```bash
firebase functions:list
```

**Deben salir cuatro**: `sendSketchNotification`, `notifySketchViewed`,
`emparejarConCreador` y `avisoDiario`.

Si **también sale `correoBienvenida`**, es el cascarón que dejó el build
fallido: hay que borrarlo (paso 9). Si no sale, **sáltate el paso 9**.

---

## Paso 9 — Borrar el cascarón

```bash
firebase functions:delete correoBienvenida --region us-central1
```

Te pregunta si estás seguro: **sí**.

**Debe salir:** `Successful delete operation.`

> No se pierde nada: es código, se vuelve a subir en el paso siguiente. Hay
> que borrarlo porque el build se cayó a medio crearla y Firebase se quedó
> creyendo que era una función de otro tipo. Por eso daba
> *«Changing from an HTTPS function to a background triggered function is
> not allowed»*.

---

## Paso 10 — Desplegar

```bash
firebase deploy --only functions
```

**Debe salir:**

```
+  functions[correoBienvenida(us-central1)] Successful create operation.
+  functions[sendSketchNotification(us-central1)] Skipped (No changes detected)
+  functions[notifySketchViewed(us-central1)] Skipped (No changes detected)
+  functions[emparejarConCreador(us-central1)] Skipped (No changes detected)
+  functions[avisoDiario(us-central1)] Skipped (No changes detected)
```

**Si vuelve a salir `npm ci ... not in sync`** → el paso 5 o el 6 no se
aplicaron. Repítelos y vuelve aquí.

---

# PARTE E — Comprobar que de verdad funciona

## Paso 11 — Las cinco funciones existen

```bash
firebase functions:list
```

**Deben salir las cinco**, `correoBienvenida` incluida.

---

## Paso 12 — El correo, de verdad

Esto es lo único que lo confirma:

1. Ventana privada → **sketch-send.com/app**
2. Crea una cuenta con **otro correo tuyo** (no el de siempre).
3. **Debe llegarte en menos de un minuto.** Mira también en **spam**.

Si no llega:

```bash
firebase functions:log --only correoBienvenida
```

| Lo que dice el registro | Qué significa |
|---|---|
| `enviado a jo***@...` | Salió bien. Si no llegó, está en spam |
| `sin RESEND_API_KEY, no se manda nada` | El paso 7 no se aplicó |
| `la cuenta no tiene correo` | Entró con un método sin correo. No es un fallo |
| `Resend respondió 403` | El dominio no está verificado (ya lo está, no debería salir) |
| `Resend respondió 422` | La dirección de `from` no es del dominio verificado |

---

## Paso 13 — El aviso diario

No hay nada que ejecutar: `avisoDiario` ya está desplegado y se dispara
**todos los días a las 13:00 UTC** (9:00 de la mañana en RD).

Para confirmar que existe y cuándo corre:

```bash
firebase functions:list | grep avisoDiario
```

Mañana por la mañana deberías recibirlo en el teléfono. **Ese es el primer
indicio real de si la app puede traer gente de vuelta.**

---

## Paso 14 — La web, que también cambió

En **sketch-send.com/app**, en una ventana privada:

- [ ] Sale **el lienzo directo**, sin login, con la pregunta del día.
- [ ] Dibuja y dale a **Enviar**: aparece el login diciendo
      **«Crea una cuenta para enviar tu dibujo»**, con «← Seguir dibujando».
- [ ] Toca la **bandeja** y el **+** de amigos: cada uno dice para qué.
- [ ] **Guardar → Imagen** sin cuenta: el PNG lleva el logo de SketchSend.

---

## Nota pendiente

`functions/package-lock.json` está en `.gitignore`, así que cada máquina
tiene el suyo y cada build en la nube resuelve versiones frescas. Eso es
justo lo que permitió que un lock viejo rompiera el despliegue sin que nadie
lo viera. Lo correcto es versionarlo. **No se hace ahora** para no meter un
conflicto de git a mitad de esto.

/* Copia `retos.js` dentro de `functions/` antes de desplegar.
 *
 * POR QUÉ UN ARCHIVO Y NO UNA LÍNEA EN firebase.json.
 *
 * Esto empezó siendo un `node -e "require('fs').copyFileSync(...)"` metido
 * en el `predeploy`. Funcionaba en el Mac y reventaba en Windows, porque
 * PowerShell se come las comillas simples y a Node le llegaba
 * `require(fs)`:
 *
 *     [eval]:1
 *     require(fs).copyFileSync(retos.js,functions\retos.js)
 *     SyntaxError: Invalid or unexpected token
 *
 * Un archivo no tiene comillas que romper, así que la orden del predeploy
 * es la misma en los dos sitios.
 *
 * POR QUÉ SE COPIA. Las 60 preguntas viven en `retos.js`, que cargan la app
 * y la landing. El correo de bienvenida dice cuál es la de hoy y tiene que
 * salir del MISMO sitio —copiarlas sería el error de siempre—, pero
 * Firebase solo sube la carpeta `functions/`. De ahí la copia.
 *
 * `functions/retos.js` está en .gitignore: es un archivo generado.
 */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const origen = path.join(raiz, 'retos.js');
const destino = path.join(raiz, 'functions', 'retos.js');

if (!fs.existsSync(origen)) {
  console.error('No encuentro retos.js en ' + origen);
  process.exit(1);
}

fs.copyFileSync(origen, destino);
console.log('retos.js copiado a functions/ (' + fs.statSync(destino).size + ' bytes)');

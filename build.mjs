import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { strict as assert } from 'node:assert';

const file = path => new URL(path, import.meta.url);
const read = path => readFileSync(file('src/' + path), 'utf8').replace(/\r\n?/g, '\n');

// El orden respeta las dependencias entre las funciones de la aplicación.
const scripts = ['datos', 'base', 'acceso', 'aula', 'docente', 'archivos', 'acciones'];
const styles = ['sanvi', 'interior', 'adaptacion'];
const js = '(()=>{\n' + scripts.map(name => read(name + '.js')).join('\n') + '\n})();';
new Script(js, { filename: 'sanvi.js' });

const image = readFileSync(file('src/ilustraciones.png')).toString('base64');
const css = styles.map(name => read(name + '.css')).join('\n');
const template = read('plantilla.html');
assert.equal(css.split('SPRITE').length, 2, 'Revisa el marcador de ilustraciones en los estilos.');
for (const tag of ['/*ESTILOS*/', '/*APP*/']) {
  assert.equal(template.split(tag).length, 2, 'Revisa el marcador ' + tag + ' de la plantilla.');
}
const html = template
  .replace('/*ESTILOS*/', () => css.replace('SPRITE', 'data:image/png;base64,' + image))
  .replace('/*APP*/', () => js);

const output = file('index.html');
if (process.argv.includes('--check')) {
  const current = readFileSync(output, 'utf8').replace(/\r\n?/g, '\n');
  if (html !== current) {
    console.error('El HTML publicado no coincide con las fuentes. Ejecuta node build.mjs y guarda index.html.');
    process.exitCode = 1;
  } else {
    console.log('El archivo index.html coincide con las fuentes de src/.');
  }
} else {
  writeFileSync(output, html, 'utf8');
  console.log('Sanvi Aprende 3.0 · index.html generado con las ilustraciones integradas.');
}

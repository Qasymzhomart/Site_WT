import { copyFile, mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const files = [
  'index.html', 'styles.css', 'lang.js', 'catalog.js', 'app.js',
  'assets/favicon.svg', 'assets/forest.svg', 'assets/plankton.webp', 'assets/space.svg'
];
await mkdir(output, { recursive: true });
for (const name of await readdir(output, { recursive: true })) {
  const relative = name.split(path.sep).join('/');
  if (!['assets', '.nojekyll', ...files].includes(relative)) {
    throw Error('Unexpected entry in dist: ' + relative + '. Use a clean build directory.');
  }
}
await mkdir(path.join(output, 'assets'), { recursive: true });
let total = 0;
for (const file of files) {
  const destination = path.join(output, file);
  await copyFile(path.join(root, file), destination);
  total += (await stat(destination)).size;
}
await writeFile(path.join(output, '.nojekyll'), '');
console.log(`Built ${files.length} public files in dist (${total} bytes).`);

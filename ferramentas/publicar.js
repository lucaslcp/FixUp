/* FixUp — monta a pasta "dist" só com os arquivos do site, para publicar no Cloudflare Pages.

   Uso: node ferramentas/publicar.js
   No Cloudflare Pages: comando de build "node ferramentas/publicar.js", pasta de saída "dist".

   Por que existe: o repositório também guarda a pasta android/ (com a chave que assina o APK e a
   senha dela), o APK, as ferramentas e os documentos. Publicar a raiz do repositório colocaria tudo
   isso na internet. Só entra no site o que está em SITE. */
const fs = require('fs');
const path = require('path');

const SITE = ['index.html', 'css', 'js', 'img'];
const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
SITE.forEach((name) => fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true }));

/* Pede aos buscadores para não listar o site: ele é para quem recebe o link. */
fs.writeFileSync(path.join(out, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n');

let files = 0;
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : files++));
walk(out);
console.log(`dist/ pronta: ${files} arquivos (${SITE.join(', ')} e _headers)`);

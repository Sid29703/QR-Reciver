const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

(async () => {
  const out = path.join(__dirname, 'jsqr.inline.js');
  await esbuild.build({
    entryPoints: [path.join(__dirname, 'jsqr-entry.js')],
    bundle: true,
    minify: true,
    platform: 'browser',
    format: 'iife',
    outfile: out
  });
  const htmlPath = path.join(__dirname, '..', 'www', 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  const bundle = fs.readFileSync(out, 'utf8');
  html = html.replace('<!-- JSQR_BUNDLE -->', `<script>${bundle}</script>`);
  fs.writeFileSync(htmlPath, html);
  fs.unlinkSync(out);
})();

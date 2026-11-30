/* FixUp — gera as ilustrações das categorias (img/categorias/*.webp) a partir da arte "Todas as categorias".

   Uso (uma vez): npm install        (nesta pasta; instala o sharp, que lê e grava imagens)
   Depois:        npm run gerar      (ou: node gerar.js [arte.webp])

   Entrada: categorias-original.webp: a grade 5 x 3 com o pica-pau em traço branco minimalista,
            sobre fundo azul-marinho escuro (1024 x 909 px). A ordem dos blocos é a de IDS, abaixo.
   Saída:   ../../img/categorias/<categoria>.webp: 220 x 220 px, fundo transparente, traço branco puro
            (no tema claro o CSS aplica filtro para azul-marinho). */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const IDS = [
  'eletricista', 'encanador', 'eletrodomesticos', 'limpeza', 'montador',
  'climatizacao', 'eletronicos', 'informatica', 'pintor', 'chaveiro',
  'jardinagem', 'frete', 'beleza', 'reformas', 'piscina'
];
const COLS = [[65, 232], [242, 410], [418, 586], [595, 764], [772, 955]];
const ROWS = [[148, 308], [386, 546], [608, 764]];
const SIZE = 220;
const SCALE = 1.38;
const MAX_DIM = 184;

const SRC = process.argv[2] || path.join(__dirname, 'categorias-original.webp');
const OUT = path.join(__dirname, '..', '..', 'img', 'categorias');

/** Extrai o traço branco de um bloco como máscara alpha (w x h) sem fundo nem ruído. */
function extractTile(px, k) {
  const [x0, x1] = COLS[k % 5];
  const [y0, y1] = ROWS[Math.floor(k / 5)];
  const w = x1 - x0;
  const h = y1 - y0;
  const alpha = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [r, g] = px(x0 + x, y0 + y);
      const v = Math.min(r, g);
      let a = Math.max(0, Math.min(1, (v - 40) / (210 - 40)));
      if (a > 0) a = Math.pow(a, 0.85);
      alpha[y * w + x] = a;
    }
  }

  /* Despeckle por componentes 8-conectados: remove pontinhos isolados da compressão. */
  const seen = new Uint8Array(w * h);
  for (let s0 = 0; s0 < w * h; s0++) {
    if (seen[s0] || alpha[s0] <= 0) continue;
    const comp = [s0];
    const st = [s0];
    seen[s0] = 1;
    let maxA = 0;
    while (st.length) {
      const j = st.pop();
      const x = j % w;
      const y = (j / w) | 0;
      if (alpha[j] > maxA) maxA = alpha[j];
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const n = ny * w + nx;
          if (!seen[n] && alpha[n] > 0) {
            seen[n] = 1;
            st.push(n);
            comp.push(n);
          }
        }
      }
    }
    if (comp.length <= 6 && maxA < 0.65) {
      comp.forEach((j) => { alpha[j] = 0; });
    }
  }

  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (alpha[y * w + x] > 0.05) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const bx0 = Math.max(0, minX - 2);
  const by0 = Math.max(0, minY - 2);
  const bx1 = Math.min(w, maxX + 3);
  const by1 = Math.min(h, maxY + 3);
  const cw = bx1 - bx0;
  const ch = by1 - by0;
  const rgba = Buffer.alloc(cw * ch * 4);

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const a = Math.round(alpha[(by0 + y) * w + (bx0 + x)] * 255);
      const o = (y * cw + x) * 4;
      if (a > 0) {
        rgba[o] = 255;
        rgba[o + 1] = 255;
        rgba[o + 2] = 255;
        rgba[o + 3] = a;
      }
    }
  }
  return { rgba, cw, ch };
}

/** Redimensiona com escala uniforme e centraliza na tela quadrada de 220 x 220 px. */
async function renderSquare({ rgba, cw, ch }) {
  const effScale = Math.min(SCALE, MAX_DIM / Math.max(cw, ch));
  const nw = Math.max(1, Math.round(cw * effScale));
  const nh = Math.max(1, Math.round(ch * effScale));
  const resized = await sharp(rgba, { raw: { width: cw, height: ch, channels: 4 } })
    .resize(nw, nh, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer();

  return sharp({
    create: { width: SIZE, height: SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .composite([{ input: resized, left: Math.floor((SIZE - nw) / 2), top: Math.floor((SIZE - nh) / 2) }])
    .png()
    .toBuffer();
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => {
    const i = (y * info.width + x) * info.channels;
    return [data[i], data[i + 1], data[i + 2]];
  };

  for (let k = 0; k < IDS.length; k++) {
    const png = await renderSquare(extractTile(px, k));
    await sharp(png)
      .webp({ quality: 95, alphaQuality: 100, effort: 6 })
      .toFile(path.join(OUT, `${IDS[k]}.webp`));
  }
  console.log(`${IDS.length} ilustrações gravadas em ${OUT}`);
})();

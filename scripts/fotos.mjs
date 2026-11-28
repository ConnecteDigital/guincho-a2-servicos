// Converte as fotos de cada pasta fotos/<slug>/ em src/assets/fotos/<slug>.jpg (e <slug>-2.jpg...)
// (redimensionada e otimizada). Fotos já convertidas não são refeitas, então
// para trocar uma foto basta apagar o .jpg correspondente em src/assets/fotos.
// A pasta fotos/geral/ vira a foto de fundo do topo da home.
import { readdir, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEM = 'fotos';
const DESTINO = 'src/assets/fotos';
const EXTENSOES = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const existe = (p) => access(p).then(() => true, () => false);

await mkdir(DESTINO, { recursive: true });
if (!(await existe(ORIGEM))) process.exit(0);
const pastas = (await readdir(ORIGEM, { withFileTypes: true })).filter((d) => d.isDirectory());

for (const pasta of pastas) {
  const arquivos = (await readdir(path.join(ORIGEM, pasta.name)))
    .filter((f) => EXTENSOES.has(path.extname(f).toLowerCase()))
    .sort();
  // 1ª foto da pasta: <slug>.jpg (foto principal do serviço); demais: <slug>-2.jpg, <slug>-3.jpg...
  for (const [i, arquivo] of arquivos.entries()) {
    const destino = path.join(DESTINO, i === 0 ? `${pasta.name}.jpg` : `${pasta.name}-${i + 1}.jpg`);
    if (await existe(destino)) continue;
    await sharp(path.join(ORIGEM, pasta.name, arquivo))
      .rotate()
      .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(destino);
    console.log(`foto convertida: ${destino}`);
  }
}

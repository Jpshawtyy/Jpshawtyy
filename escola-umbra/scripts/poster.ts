// npm run poster -- [props.json] [saida.png]
// Gera o pôster da Liga Umbra: story vertical (1080x1920) e horizontal (1920x1080, arquivo -horizontal.png). Sem props, usa o texto padrão de src/poster/PosterLiga.tsx.

import fs from 'node:fs';
import path from 'node:path';
import {garantirProxy, prepararNavegador} from './ambiente';

garantirProxy();
const {bundle} = await import('@remotion/bundler');
const {renderStill, selectComposition} = await import('@remotion/renderer');
const {RAIZ} = await import('./cartas');

const [arquivoProps, saidaArg] = process.argv.slice(2);
const inputProps = arquivoProps ? JSON.parse(fs.readFileSync(path.resolve(arquivoProps), 'utf8')) : {};
const saida = path.resolve(saidaArg ?? path.join(RAIZ, 'out', 'liga', 'poster-liga-umbra.png'));
fs.mkdirSync(path.dirname(saida), {recursive: true});
const saidaH = saida.replace(/\.png$/i, '-horizontal.png');
const navegador = await prepararNavegador();
const serveUrl = await bundle({entryPoint: path.join(RAIZ, 'src', 'poster', 'index.tsx'), publicDir: path.join(RAIZ, 'public')});
const comum = {serveUrl, inputProps, ...navegador, logLevel: 'error' as const};
for (const [id, arquivo] of [['PosterLiga', saida], ['PosterLigaHorizontal', saidaH]] as const) {
  const composition = await selectComposition({...comum, id});
  await renderStill({...comum, composition, output: arquivo, imageFormat: 'png'});
  console.log(`  pronto: ${path.relative(process.cwd(), arquivo)}`);
}
process.exit(0);

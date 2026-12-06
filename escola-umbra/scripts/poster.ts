// npm run poster -- [props.json] [saida.png]
// Gera o pôster de story da Liga Umbra (1080x1920). Sem props, usa o texto padrão de src/poster/PosterLiga.tsx.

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
const navegador = await prepararNavegador();
const serveUrl = await bundle({entryPoint: path.join(RAIZ, 'src', 'poster', 'index.tsx'), publicDir: path.join(RAIZ, 'public')});
const comum = {serveUrl, inputProps, ...navegador, logLevel: 'error' as const};
const composition = await selectComposition({...comum, id: 'PosterLiga'});
await renderStill({...comum, composition, output: saida, imageFormat: 'png'});
console.log(`  pronto: ${path.relative(process.cwd(), saida)}`);
process.exit(0);

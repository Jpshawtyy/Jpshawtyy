// Entrada separada só para os pôsteres (renderizados por scripts/poster.ts).
import React from 'react';
import {Still, registerRoot} from 'remotion';
import {POSTER_PADRAO, PosterLiga} from './PosterLiga';
import '../fontes';

const RaizPoster: React.FC = () => (
  <>
    <Still id="PosterLiga" component={PosterLiga} width={1080} height={1920} defaultProps={POSTER_PADRAO} />
    <Still id="PosterLigaHorizontal" component={PosterLiga} width={1920} height={1080} defaultProps={POSTER_PADRAO} />
  </>
);

registerRoot(RaizPoster);

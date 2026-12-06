// Pôster de story (1080x1920) da Liga Umbra no estilo key art de e-sports:
// medalhão 3D em ouro e esmalte, cartas em leque desfocadas, fumaça, faíscas e título em ouro escovado.
// Os textos vêm por props para reaproveitar em outros torneios.

import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import {FONTE_MONO, FONTE_TEXTO, FONTE_TITULO} from '../fontes';

export type PropsPoster = {
  topo: string;
  tag: string;
  linha1: string;
  linha2: string;
  data: string;
  botao: string;
  rodape: string;
};

export const POSTER_PADRAO: PropsPoster = {
  topo: 'LIGA UMBRA · TORNEIO ONLINE',
  tag: 'SEGUNDA-FEIRA',
  linha1: 'TEM',
  linha2: 'TORNEIO',
  data: '07 · DEZ',
  botao: 'INSCRIÇÃO NO LINK DA BIO',
  rodape: 'ligaumbra.com.br',
};

const PRETO = '#08080A';
const OURO = '#E8B84A';
const VERMELHO = '#D6334A';
const CREME = '#F4EFE4';

// ouro metálico: faixas claras e escuras alternadas imitam reflexo de metal polido
const METAL = 'linear-gradient(180deg, #fff3c4 0%, #f2cf74 18%, #b9862c 38%, #fbe39a 52%, #c8922f 66%, #8a5f1c 84%, #e8b84a 100%)';
const METAL_ARO = 'conic-gradient(from 200deg, #7a5418, #f9e3a0, #b8862e, #fff6d6, #9c7226, #e8b84a, #6e4a14, #f3d27e, #7a5418)';

// pseudo-aleatório fixo (a imagem sai igual toda vez)
const acaso = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const CX = 540;
const MED_Y = 560; // centro do medalhão
const MED_D = 440;

const Fumaca: React.FC = () => (
  <>
    {[
      {x: 200, y: 900, w: 900, h: 420, o: 0.07},
      {x: 880, y: 760, w: 800, h: 380, o: 0.06},
      {x: 540, y: 1250, w: 1300, h: 500, o: 0.05},
      {x: 300, y: 420, w: 700, h: 360, o: 0.05},
    ].map((f, i) => (
      <div
        key={i}
        style={{position: 'absolute', left: f.x - f.w / 2, top: f.y - f.h / 2, width: f.w, height: f.h, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(230,220,200,${f.o}) 0%, transparent 70%)`, filter: 'blur(30px)'}}
      />
    ))}
  </>
);

const Holofote: React.FC = () => (
  <>
    {/* cone de luz vindo de cima */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: -40,
        width: 1080,
        height: 1200,
        clipPath: 'polygon(40% 0, 60% 0, 92% 100%, 8% 100%)',
        background: 'linear-gradient(180deg, rgba(255,236,190,0.22) 0%, rgba(255,226,170,0.08) 55%, transparent 100%)',
        filter: 'blur(26px)',
      }}
    />
    <div style={{position: 'absolute', left: CX - 260, top: -160, width: 520, height: 320, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,240,200,0.5), transparent 70%)', filter: 'blur(20px)'}} />
  </>
);

const Aneis: React.FC = () => {
  const y = 880;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {/* poça de luz no chão */}
      <div style={{position: 'absolute', left: CX - 420, top: y - 90, width: 840, height: 180, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(232,184,74,0.28), transparent 70%)', filter: 'blur(14px)'}} />
      {[
        {w: 980, o: 0.18, b: 2, tr: ''},
        {w: 760, o: 0.32, b: 2, tr: ''},
        {w: 560, o: 0.5, b: 3, tr: ''},
        {w: 870, o: 0.35, b: 2, tr: 'dashed'},
      ].map((a, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: CX - a.w / 2,
            top: y - (a.w * 0.2) / 2,
            width: a.w,
            height: a.w * 0.2,
            borderRadius: '50%',
            border: `${a.b}px ${a.tr || 'solid'} ${a.tr ? `rgba(214,51,74,${a.o})` : `rgba(232,184,74,${a.o})`}`,
            boxShadow: a.tr ? undefined : `0 0 18px rgba(232,184,74,${a.o * 0.5})`,
          }}
        />
      ))}
    </div>
  );
};

const VersoCarta: React.FC<{rot: number; dx: number; dy: number}> = ({rot, dx, dy}) => {
  const W = 290;
  const H = 405;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - W / 2 + dx,
        top: MED_Y - H / 2 + dy,
        width: W,
        height: H,
        borderRadius: 16,
        transform: `rotate(${rot}deg)`,
        transformOrigin: '50% 110%',
        background: 'linear-gradient(160deg, #1a1712 0%, #0b0b0d 60%, #15120c 100%)',
        boxShadow: `inset 0 0 0 5px ${OURO}, inset 0 0 0 9px #0b0b0d, inset 0 0 0 11px rgba(232,184,74,0.6), 0 30px 60px rgba(0,0,0,0.8)`,
        filter: 'blur(3.5px) brightness(0.8)',
        overflow: 'hidden',
      }}
    >
      {/* trama dourada discreta */}
      <div style={{position: 'absolute', inset: 22, borderRadius: 8, backgroundImage: 'repeating-linear-gradient(45deg, rgba(232,184,74,0.16) 0 2px, transparent 2px 22px), repeating-linear-gradient(-45deg, rgba(232,184,74,0.16) 0 2px, transparent 2px 22px)'}} />
      <div style={{position: 'absolute', left: W / 2 - 60, top: H / 2 - 60, width: 120, height: 120, transform: 'rotate(45deg)', border: `4px solid ${OURO}`, background: '#0b0b0d'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,240,200,0.18) 0%, transparent 35%)'}} />
    </div>
  );
};

const Medalhao: React.FC = () => {
  const R = MED_D / 2;
  const camadas = 20; // espessura da moeda
  return (
    <div style={{position: 'absolute', left: CX - R, top: MED_Y - R, width: MED_D, height: MED_D, perspective: 1400}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: 'rotateX(16deg) rotateY(-26deg) rotateZ(-4deg)'}}>
        {/* borda da moeda: discos empilhados para trás */}
        {Array.from({length: camadas}, (_, i) => (
          <div
            key={i}
            style={{position: 'absolute', inset: 0, borderRadius: '50%', transform: `translateZ(${-(i + 1) * 2.4}px)`, background: i % 3 === 0 ? '#c99a3c' : i % 3 === 1 ? '#8e6420' : '#b5842e'}}
          />
        ))}
        {/* face: aro de metal + emblema esmaltado */}
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: METAL_ARO, boxShadow: '0 0 0 2px rgba(255,246,214,0.9), 0 0 60px rgba(232,184,74,0.6)'}} />
        <div style={{position: 'absolute', inset: 18, borderRadius: '50%', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.7), inset 0 -3px 6px rgba(255,240,200,0.4)', overflow: 'hidden', background: PRETO}}>
          <Img src={staticFile('logo.png')} style={{width: '100%', height: '100%', transform: 'scale(1.045)', filter: 'saturate(1.08) contrast(1.06)'}} />
          {/* brilho de esmalte: reflexo diagonal e luz de cima */}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 26%, transparent 34%, transparent 62%, rgba(255,230,180,0.14) 70%, transparent 78%)', mixBlendMode: 'screen'}} />
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 32% 22%, rgba(255,250,235,0.35), transparent 38%)', mixBlendMode: 'screen'}} />
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 85%, rgba(0,0,0,0.45), transparent 55%)'}} />
        </div>
        {/* luz de contorno */}
        <div style={{position: 'absolute', inset: -2, borderRadius: '50%', boxShadow: 'inset 6px -4px 0 rgba(255,250,230,0.55), inset -3px 3px 0 rgba(90,60,20,0.6)'}} />
      </div>
    </div>
  );
};

const Brilho: React.FC = () => (
  <>
    {/* raios de luz atrás do medalhão */}
    <div
      style={{
        position: 'absolute',
        left: CX - 700,
        top: MED_Y - 700,
        width: 1400,
        height: 1400,
        borderRadius: '50%',
        background: 'repeating-conic-gradient(from 0deg, rgba(255,226,160,0.16) 0deg 3deg, transparent 3deg 14deg)',
        WebkitMaskImage: 'radial-gradient(circle, black 18%, transparent 62%)',
        maskImage: 'radial-gradient(circle, black 18%, transparent 62%)',
        filter: 'blur(4px)',
      }}
    />
    <div style={{position: 'absolute', left: CX - 460, top: MED_Y - 460, width: 920, height: 920, borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,184,74,0.55) 0%, rgba(232,184,74,0.18) 35%, transparent 65%)', filter: 'blur(10px)'}} />
  </>
);

const Faiscas: React.FC<{L: number; A: number; cx: number; cy: number}> = ({L, A, cx, cy}) => (
  <>
    {Array.from({length: Math.round((L * A) / 18000)}, (_, i) => {
      const x = acaso(i) * L;
      const y = A * 0.06 + acaso(i + 500) * A * 0.76;
      const perto = Math.hypot(x - cx, y - cy) < 380;
      const t = 2 + acaso(i + 900) * (i % 9 === 0 ? 10 : 4);
      const desfoque = i % 9 === 0 ? 3 : 0;
      const cor = acaso(i + 77) > 0.8 ? '#ff8a4a' : acaso(i + 33) > 0.5 ? '#ffd889' : OURO;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: t,
            height: t,
            borderRadius: '50%',
            background: cor,
            opacity: (perto ? 0.95 : 0.35 + acaso(i + 4) * 0.6) * (y > A * 0.78 ? 0.5 : 1),
            boxShadow: `0 0 ${t * 3}px ${cor}`,
            filter: desfoque ? `blur(${desfoque}px)` : undefined,
          }}
        />
      );
    })}
  </>
);

const Grao: React.FC<{L: number; A: number}> = ({L, A}) => (
  <svg width={L} height={A} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.22}}>
    <filter id="grao">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grao)" />
  </svg>
);

// Título em ouro escovado com sombra vermelha deslocada (duas camadas: a sombra e o metal por cima).
const TituloOuro: React.FC<{texto: string; tamanho: number}> = ({texto, tamanho}) => {
  const base: React.CSSProperties = {fontFamily: FONTE_TITULO, fontSize: tamanho, lineHeight: 0.92, letterSpacing: '0.01em', whiteSpace: 'nowrap'};
  return (
    <div style={{position: 'relative', transform: 'skewX(-10deg)'}}>
      <div style={{...base, position: 'absolute', left: 9, top: 9, color: VERMELHO}}>{texto}</div>
      <div
        style={{
          ...base,
          position: 'relative',
          backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 4px), ${METAL}`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          filter: 'drop-shadow(0 0 18px rgba(232,184,74,0.35))',
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// A cena do medalhão (holofote, fumaça, anéis, cartas e medalhão), desenhada no espaço do pôster vertical.
const Cena: React.FC = () => (
  <>
    <Holofote />
    <Fumaca />
    <Aneis />
    <Brilho />
    <VersoCarta rot={-20} dx={-120} dy={20} />
    <VersoCarta rot={20} dx={120} dy={20} />
    <VersoCarta rot={0} dx={0} dy={-30} />
    {/* sombra do medalhão no chão */}
    <div style={{position: 'absolute', left: CX - 230, top: 850, width: 460, height: 70, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.75), transparent 70%)'}} />
    <Medalhao />
  </>
);

const Bloco: React.FC<{p: PropsPoster; topo?: boolean; escala?: number}> = ({p, topo, escala = 1}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    {topo ? (
      <div style={{marginBottom: 34 * escala, fontFamily: FONTE_MONO, fontWeight: 700, fontSize: 30 * escala, letterSpacing: '0.36em', paddingLeft: '0.36em', color: OURO, textShadow: '0 0 20px rgba(232,184,74,0.4)', whiteSpace: 'nowrap'}}>{p.topo}</div>
    ) : null}
    <div style={{transform: 'skewX(-12deg)', background: VERMELHO, padding: `${10 * escala}px ${34 * escala}px`, boxShadow: '0 10px 30px rgba(214,51,74,0.45)'}}>
      <div style={{transform: 'skewX(12deg)', fontFamily: FONTE_MONO, fontWeight: 700, fontSize: 40 * escala, letterSpacing: '0.22em', color: CREME}}>{p.tag}</div>
    </div>
    <div style={{marginTop: 18 * escala, fontFamily: FONTE_TITULO, fontSize: 132 * escala, lineHeight: 0.92, color: CREME, transform: 'skewX(-10deg)', textShadow: '0 8px 30px rgba(0,0,0,0.8)'}}>{p.linha1}</div>
    <TituloOuro texto={p.linha2} tamanho={212 * escala} />
    <div style={{marginTop: 18 * escala, fontFamily: FONTE_MONO, fontWeight: 600, fontSize: 54 * escala, letterSpacing: '0.34em', color: CREME, paddingLeft: '0.34em'}}>{p.data}</div>
    <div style={{marginTop: 22 * escala, padding: `${18 * escala}px ${44 * escala}px`, border: `3px solid ${OURO}`, borderRadius: 6, background: 'rgba(8,8,10,0.6)', boxShadow: `0 0 26px rgba(232,184,74,0.25), inset 0 0 18px rgba(232,184,74,0.12)`, fontFamily: FONTE_MONO, fontWeight: 700, fontSize: 38 * escala, letterSpacing: '0.16em', color: CREME}}>
      {p.botao}
    </div>
    <div style={{marginTop: 20 * escala, fontFamily: FONTE_TEXTO, fontWeight: 500, fontSize: 28 * escala, letterSpacing: '0.12em', color: '#8d8a86'}}>{p.rodape}</div>
  </div>
);

export const PosterLiga: React.FC<PropsPoster> = (p) => {
  const {width: L, height: A} = useVideoConfig();
  const horizontal = L > A;
  // no horizontal, a cena do medalhão vai para a esquerda e o texto para a direita
  const dx = horizontal ? 60 : 0;
  const dy = horizontal ? -80 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: PRETO, overflow: 'hidden'}}>
      {/* brilho vermelho vindo de baixo */}
      <div style={{position: 'absolute', left: -300, top: A - 620, width: L + 600, height: 900, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(214,51,74,0.55) 0%, rgba(214,51,74,0.18) 40%, transparent 70%)', filter: 'blur(20px)'}} />
      {horizontal ? (
        <div style={{position: 'absolute', left: L * 0.72 - 500, top: A * 0.45 - 400, width: 1000, height: 800, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(232,184,74,0.10), transparent 65%)', filter: 'blur(20px)'}} />
      ) : null}
      <div style={{position: 'absolute', left: dx, top: dy, width: 1080, height: 1920}}>
        <Cena />
      </div>
      <Faiscas L={L} A={A} cx={CX + dx} cy={MED_Y + dy} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${horizontal ? '35% 45%' : '50% 45%'}, transparent 45%, rgba(0,0,0,0.75) 100%)`}} />
      {horizontal ? (
        <div style={{position: 'absolute', left: 1080, width: 800, top: 0, height: A, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          <Bloco p={p} topo escala={0.92} />
        </div>
      ) : (
        <>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 262, textAlign: 'center', fontFamily: FONTE_MONO, fontWeight: 700, fontSize: 34, letterSpacing: '0.42em', color: OURO, textShadow: '0 0 20px rgba(232,184,74,0.4)'}}>
            {p.topo}
          </div>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 928}}>
            <Bloco p={p} />
          </div>
        </>
      )}
      <Grao L={L} A={A} />
    </AbsoluteFill>
  );
};

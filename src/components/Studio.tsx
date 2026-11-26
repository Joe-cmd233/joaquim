import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS as C, FONT, W, H} from '../config';

type Props = {desk: boolean; screen: string; board?: {text: string; progress: number} | null; children?: React.ReactNode};

const Screen: React.FC<{kind: string; f: number}> = ({kind, f}) => {
  const base = <rect x={700} y={1080} width={310} height={210} rx={8} fill={kind === 'off' ? '#2B3A4F' : '#fff'} />;
  if (kind === 'whatsapp') return (
    <g>{base}<rect x={700} y={1080} width={310} height={44} fill="#25D366" />
      <text x={716} y={1111} fontFamily={FONT} fontSize={26} fontWeight={800} fill="#fff">WhatsApp</text>
      <rect x={700} y={1124} width={310} height={166} fill={C.cream} />
      <text x={855} y={1215} textAnchor="middle" fontFamily={FONT} fontSize={26} fill="#7a7a7a">Nenhuma mensagem</text></g>);
  if (kind === 'instagram') return (
    <g>{base}<rect x={700} y={1080} width={310} height={44} fill="#E1306C" />
      <text x={716} y={1111} fontFamily={FONT} fontSize={26} fontWeight={800} fill="#fff">Instagram</text>
      <rect x={700} y={1124} width={310} height={166} fill="#fff" />
      <g transform={`translate(855 1190) rotate(${f * 12})`}><circle r={22} fill="none" stroke={C.skyDark} strokeWidth={7} strokeDasharray="90 50" /></g>
      <text x={855} y={1262} textAnchor="middle" fontFamily={FONT} fontSize={24} fill="#7a7a7a">0 encomendas</text></g>);
  return <g>{base}{kind === 'blank' && <rect x={716} y={1100} width={120} height={14} rx={7} fill={C.skyDark} />}</g>;
};

export const Studio: React.FC<Props> = ({desk, screen, board, children}) => {
  const f = useCurrentFrame();
  const sway = (n: number) => Math.sin(f / 30 + n) * 2.5;
  const chars = board ? Math.ceil(board.progress * board.text.length) : 0;
  const lines = board ? board.text.slice(0, chars).split('\n') : [];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
      <rect width={W} height={H} fill={C.cream} />
      <rect y={1250} width={W} height={H - 1250} fill={C.sky} />
      <rect y={1240} width={W} height={14} fill={C.creamDark} />
      {/* janela */}
      <g><rect x={60} y={430} width={270} height={300} rx={10} fill={C.sky} stroke={C.yellowDark} strokeWidth={12} />
        <g transform={`translate(${(f % 300) - 40} 0)`}><ellipse cx={120} cy={520} rx={50} ry={20} fill="#fff" /><ellipse cx={160} cy={510} rx={36} ry={18} fill="#fff" /></g>
        <rect x={60} y={430} width={270} height={300} fill="none" /><line x1={195} y1={430} x2={195} y2={730} stroke={C.yellowDark} strokeWidth={8} /><line x1={60} y1={580} x2={330} y2={580} stroke={C.yellowDark} strokeWidth={8} /></g>
      {/* prateleira com livros */}
      <g>{['#E26D5C', C.blue, C.yellow, '#6BAA75', C.navy].map((c, i) => (
        <rect key={i} x={365 + i * 26} y={575 - (i % 2) * 12} width={22} height={70 + (i % 2) * 12} fill={c} />))}
        <rect x={350} y={645} width={170} height={14} rx={4} fill={C.wood} /></g>
      {/* desenhos na parede */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${80 + i * 95} ${790 + (i % 2) * 40}) rotate(${sway(i) + (i - 1) * 4} 40 50)`}>
          <rect width={80} height={100} fill="#fff" stroke={C.creamDark} strokeWidth={3} />
          <path d={i === 0 ? 'M12 70 Q40 10 68 70' : i === 1 ? 'M12 20 L68 80 M68 20 L12 80' : 'M40 18 a22 22 0 1 0 0.1 0'} fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
        </g>))}
      {/* quadro */}
      <g><rect x={600} y={560} width={440} height={480} rx={10} fill="#fff" stroke={C.wood} strokeWidth={14} />
        {lines.map((l, i) => (
          <text key={i} x={820} y={680 + i * 110} textAnchor="middle" fontFamily={FONT} fontSize={72} fontWeight={900} fill={C.navy}>{l}</text>))}</g>
      {/* violão */}
      <g transform="rotate(8 1040 1250)"><rect x={1030} y={940} width={22} height={300} fill={C.wood} />
        <ellipse cx={1041} cy={1330} rx={78} ry={96} fill={C.yellowDark} /><circle cx={1041} cy={1330} r={26} fill={C.hair} /></g>
      {/* teclado musical */}
      <g><rect x={0} y={1180} width={215} height={64} rx={8} fill="#fff" stroke={C.navy} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={28 + i * 38} y={1180} width={22} height={38} fill={C.navy} />)}
        <rect x={20} y={1244} width={10} height={140} fill={C.navy} /><rect x={185} y={1244} width={10} height={140} fill={C.navy} /></g>
      {children}
      {desk && (
        <g>
          <rect y={1380} width={W} height={H - 1380} fill={C.yellow} />
          <rect y={1380} width={W} height={30} fill={C.yellowDark} />
          <rect x={130} y={1362} width={340} height={22} rx={6} fill="#fff" stroke={C.navy} strokeWidth={3} />
          {Array.from({length: 14}).map((_, i) => <rect key={i} x={142 + i * 23} y={1368} width={17} height={8} fill={C.skyDark} />)}
          <rect x={845} y={1290} width={20} height={90} fill={C.navy} />
          <rect x={780} y={1370} width={150} height={14} rx={6} fill={C.navy} />
          <rect x={685} y={1065} width={340} height={240} rx={16} fill={C.navy} />
          <Screen kind={screen} f={f} />
          <g transform="rotate(-6 560 1370)"><rect x={540} y={1340} width={110} height={40} fill="#fff" stroke={C.creamDark} strokeWidth={3} /></g>
          <rect x={520} y={1335} width={90} height={45} fill={C.blue} />
          <rect x={30} y={1340} width={80} height={40} rx={8} fill="#fff" stroke={C.navy} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};

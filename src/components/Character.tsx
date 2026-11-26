import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS as C} from '../config';

type P = {x: number; y?: number; scale?: number; expression: string; lookAt: string; pose: string; talking: boolean; writeProgress?: number};

const BROWS: Record<string, number[][]> = {
  neutral: [[148, 108, 185, 108], [215, 108, 252, 108]],
  sad: [[148, 114, 185, 102], [215, 102, 252, 114]],
  surprised: [[148, 90, 185, 88], [215, 88, 252, 90]],
  smirk: [[148, 108, 185, 106], [215, 94, 252, 98]],
  worried: [[148, 110, 185, 96], [215, 96, 252, 110]],
  deadpan: [[148, 114, 185, 114], [215, 114, 252, 114]],
  happy: [[148, 102, 185, 100], [215, 100, 252, 102]],
};
const MOUTH: Record<string, string> = {
  neutral: 'M178 200 Q200 206 222 200', sad: 'M178 210 Q200 192 222 210', smirk: 'M180 203 Q205 212 226 194',
  worried: 'M180 206 Q190 198 200 206 Q210 214 220 206', deadpan: 'M182 202 L218 202', happy: 'M176 196 Q200 228 224 196 Z',
};
const EYE_OPEN: Record<string, number> = {neutral: 19, sad: 17, surprised: 24, smirk: 17, worried: 20, deadpan: 11, happy: 16};
const LOOK: Record<string, [number, number]> = {camera: [0, 0], screen: [8, 3], up: [0, -8], down: [0, 8]};

const Arm: React.FC<{s: number[]; e: number[]; h: number[]}> = ({s, e, h}) => (
  <g strokeLinecap="round" fill="none">
    <line x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} stroke={C.shirt} strokeWidth={42} />
    <line x1={e[0]} y1={e[1]} x2={h[0]} y2={h[1]} stroke={C.skin} strokeWidth={30} />
    <circle cx={h[0]} cy={h[1]} r={17} fill={C.skin} stroke="none" />
  </g>
);

export const Character: React.FC<P> = ({x, y = 760, scale = 1.7, expression, lookAt, pose, talking, writeProgress = 0}) => {
  const f = useCurrentFrame();
  const ex = BROWS[expression] ? expression : 'neutral';
  const standing = pose === 'standing' || pose === 'writing';
  const blink = f % 100 > 94;
  const eyeRy = (EYE_OPEN[ex] ?? 19) * (blink ? 0.1 : 1);
  const [px, py] = LOOK[lookAt] ?? [0, 0];
  const wobble = lookAt === 'screen' ? Math.sin(f / 12) * 2 : 0;
  const bob = Math.sin(f / 18) * 3;
  const tilt = Math.sin(f / 45) * 2.5 + (ex === 'smirk' ? 4 : 0) + (ex === 'sad' ? -3 : 0);
  const open = (Math.sin(f * 1.1) + 1) / 2;

  let L: number[][], R: number[][];
  if (pose === 'typing') {
    L = [[125, 295], [100, 420], [165, 352 + Math.sin(f * 0.9) * 6]];
    R = [[275, 295], [300, 420], [238, 352 + Math.cos(f * 0.8) * 6]];
  } else if (pose === 'idle') {
    L = [[125, 295], [100, 420], [165, 352]];
    R = [[275, 295], [300, 420], [238, 352]];
  } else if (pose === 'writing') {
    L = [[125, 295], [100, 400], [95, 470 + Math.sin(f / 25) * 3]];
    R = [[275, 295], [345, 230], [360 + writeProgress * 60, 110 + Math.sin(f * 0.7) * 9]];
  } else {
    L = [[125, 295], [100, 400], [95, 470 + Math.sin(f / 25) * 3]];
    R = [[275, 295], [300, 400], [305, 470 + Math.sin(f / 25 + 1) * 3]];
  }
  const [bl, br] = BROWS[ex];
  const mouthPath = MOUTH[ex] ?? MOUTH.neutral;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {standing && (
        <g>
          <rect x={125} y={540} width={68} height={110} fill={C.pants} />
          <rect x={207} y={540} width={68} height={110} fill={C.pants} />
          <ellipse cx={150} cy={655} rx={42} ry={14} fill={C.navy} />
          <ellipse cx={250} cy={655} rx={42} ry={14} fill={C.navy} />
        </g>
      )}
      <path d="M110 335 Q110 255 200 250 Q290 255 290 335 L290 560 L110 560 Z" fill={C.shirt} transform={`translate(0 ${bob / 3})`} />
      <path d="M170 258 Q200 285 230 258" fill="none" stroke={C.skyDark} strokeWidth={6} />
      <Arm s={L[0]} e={L[1]} h={L[2]} />
      <Arm s={R[0]} e={R[1]} h={R[2]} />
      <rect x={180} y={215} width={40} height={50} fill={C.skin} />
      <g transform={`translate(0 ${bob}) rotate(${tilt} 200 240)`}>
        <circle cx={118} cy={152} r={14} fill={C.skin} />
        <circle cx={282} cy={152} r={14} fill={C.skin} />
        <ellipse cx={200} cy={150} rx={82} ry={92} fill={C.skin} />
        <path d="M114 142 Q108 50 200 46 Q292 50 286 142 Q272 96 214 92 Q196 110 160 100 Q128 104 114 142Z" fill={C.hair} />
        <path d="M186 48 Q170 22 196 18 Q190 34 206 46Z" fill={C.hair} />
        <circle cx={142} cy={178} r={13} fill="#F2A58E" opacity={0.5} />
        <circle cx={258} cy={178} r={13} fill="#F2A58E" opacity={0.5} />
        {[166, 234].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={138} rx={17} ry={eyeRy} fill="#fff" stroke={C.hair} strokeWidth={2} />
            {!blink && <circle cx={cx + px + wobble} cy={138 + py} r={8} fill={C.hair} />}
          </g>
        ))}
        <line x1={bl[0]} y1={bl[1]} x2={bl[2]} y2={bl[3]} stroke={C.hair} strokeWidth={7} strokeLinecap="round" />
        <line x1={br[0]} y1={br[1]} x2={br[2]} y2={br[3]} stroke={C.hair} strokeWidth={7} strokeLinecap="round" />
        <path d="M196 150 Q188 172 203 175" fill="none" stroke="#C98F66" strokeWidth={4} strokeLinecap="round" />
        {talking ? (
          <g>
            <ellipse cx={200} cy={204} rx={19} ry={3 + 13 * open} fill={C.mouth} />
            <ellipse cx={200} cy={208 + 6 * open} rx={10} ry={4 * open} fill="#E58C8C" />
          </g>
        ) : ex === 'surprised' ? (
          <ellipse cx={200} cy={206} rx={11} ry={15} fill={C.mouth} />
        ) : (
          <path d={mouthPath} fill={ex === 'happy' ? C.mouth : 'none'} stroke={C.mouth} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
    </g>
  );
};

import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {COLORS as C, FONT} from '../config';
import weights from '../data/interactions.json';
import type {Step} from '../types';

const PATHS: Record<string, {d: string; color: string; label: string}> = {
  like: {d: 'M65 112 C20 77 15 42 40 30 C55 24 65 34 65 42 C65 34 75 24 90 30 C115 42 110 77 65 112Z', color: '#E2506B', label: 'curtida'},
  comment: {d: 'M20 25 H110 V85 H62 L38 110 V85 H20Z', color: C.blue, label: 'comentário'},
  save: {d: 'M35 20 H95 V112 L65 90 L35 112Z', color: C.yellowDark, label: 'salvar'},
  share: {d: 'M18 60 L112 20 L82 112 L62 74Z', color: '#4CAF7A', label: 'compart.'},
  follow: {d: 'M50 30 a20 20 0 1 0 0.1 0 M15 108 Q15 70 50 70 Q85 70 85 108Z M98 40 v36 M80 58 h36', color: C.navy, label: 'seguidor'},
};

export const RuleIcons: React.FC<{steps: Step[]; resetAt: number}> = ({steps, resetAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (t > resetAt + 0.4) return null;
  return (
    <div style={{position: 'absolute', top: 520, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14}}>
      {steps.map((s) => {
        const sc = t < s.at ? 0 : spring({frame: frame - s.at * fps, fps, config: {damping: 9}});
        const out = t > resetAt ? Math.max(0, 1 - (t - resetAt) / 0.4) : 1;
        const p = PATHS[s.type];
        return (
          <div key={s.type} style={{width: 190, textAlign: 'center', transform: `scale(${sc * out})`}}>
            <svg width={130} height={130} viewBox="0 0 130 130"><path d={p.d} fill={s.type === 'follow' ? 'none' : p.color} stroke={s.type === 'follow' ? p.color : C.navy} strokeWidth={s.type === 'follow' ? 8 : 5} strokeLinejoin="round" strokeLinecap="round" /></svg>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.navy}}>+{(weights as Record<string, number>)[s.type]}</div>
            <div style={{fontFamily: FONT, fontSize: 24, color: C.navy}}>{p.label}</div>
          </div>
        );
      })}
    </div>
  );
};

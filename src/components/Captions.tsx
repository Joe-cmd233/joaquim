import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {COLORS as C, FONT} from '../config';
import type {Caption} from '../types';

export const activeCaption = (dialogue: Caption[], t: number) => dialogue.find((c) => t >= c.from && t < c.to);

export const Captions: React.FC<{dialogue: Caption[]}> = ({dialogue}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const c = activeCaption(dialogue, t);
  if (!c) return null;
  const words = c.text.split(' ');
  const weights = words.map((w) => w.length + 1);
  const total = weights.reduce((a, b) => a + b, 0);
  const prog = (t - c.from) / (c.to - c.from);
  let acc = 0, cur = 0;
  weights.forEach((w, i) => { if (prog * total >= acc) cur = i; acc += w; });
  const op = interpolate(t, [c.from, c.from + 0.15, c.to - 0.15, c.to], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const isChar = c.speaker === 'PERSONAGEM';
  return (
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 380, opacity: op, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: isChar ? C.yellow : 'rgba(31,58,95,0.92)', borderRadius: 36, padding: '22px 34px', border: `5px solid ${C.navy}`}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 3, color: isChar ? C.navy : C.sky, marginBottom: 8}}>{c.speaker}</div>
        <div style={{fontFamily: FONT, fontSize: 50, fontWeight: 900, lineHeight: 1.2, color: isChar ? C.navy : '#fff'}}>
          {words.map((w, i) => (
            <span key={i} style={{display: 'inline-block', marginRight: 12, opacity: i > cur ? 0.5 : 1, color: i === cur ? (isChar ? '#fff' : C.yellow) : undefined, transform: i === cur ? 'scale(1.1)' : 'none'}}>{w}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

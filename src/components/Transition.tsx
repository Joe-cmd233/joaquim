import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {COLORS as C, W} from '../config';

export const Transition: React.FC<{kind: string; frames?: number}> = ({kind, frames = 12}) => {
  const f = useCurrentFrame();
  if (kind !== 'wipe' || f > frames) return null;
  const p = interpolate(f, [0, frames], [0, 1], {easing: Easing.in(Easing.cubic)});
  return <div style={{position: 'absolute', inset: 0, background: C.yellow, transform: `translateX(${-p * (W + 200)}px)`, borderRight: `40px solid ${C.skyDark}`}} />;
};

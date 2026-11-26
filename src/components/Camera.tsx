import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import type {CamPose} from '../types';

export const Camera: React.FC<{from: CamPose; to: CamPose; duration: number; origin?: [number, number]; children: React.ReactNode}> = ({from, to, duration, origin = [540, 960], children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, duration], [0, 1], {easing: Easing.inOut(Easing.ease), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const z = from.zoom + (to.zoom - from.zoom) * p;
  const x = from.x + (to.x - from.x) * p + Math.sin(f / 40) * 3;
  const y = from.y + (to.y - from.y) * p + Math.cos(f / 50) * 3;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${origin[0]}px ${origin[1]}px`, transform: `translate(${x}px, ${y}px) scale(${z})`}}>
      {children}
    </div>
  );
};

import React from 'react';
import {interpolate} from 'remotion';
import {COLORS as C, FONT} from '../config';

const pad = (n: number) => String(n).padStart(2, '0');

export const DayBadge: React.FC<{day: number; total: number}> = ({day, total}) => (
  <div style={{position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: C.yellow, color: C.navy, fontFamily: FONT, fontWeight: 900, fontSize: 54, padding: '10px 40px', borderRadius: 40, border: `6px solid ${C.navy}`}}>
      DIA {pad(day)}/{total}
    </div>
  </div>
);

export const ClientCounter: React.FC<{value: number; pulse: number}> = ({value, pulse}) => {
  const s = interpolate(pulse, [0, 5, 14], [1.25, 1.0, 1.0], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 320, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${s})`, background: C.sky, color: C.navy, fontFamily: FONT, fontWeight: 900, fontSize: 60, padding: '10px 44px', borderRadius: 40, border: `6px solid ${C.navy}`}}>
        CLIENTES: {value}
      </div>
    </div>
  );
};

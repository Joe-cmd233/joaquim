import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import type {EpisodeData} from './types';
import weights from './data/interactions.json';
import {SceneView} from './components/SceneView';
import {DayBadge, ClientCounter} from './components/Counter';
import {Captions} from './components/Captions';
import {RuleIcons} from './components/RuleIcons';
import {AudioLayer} from './components/Narration';
import {COLORS as C, FONT} from './config';

const W_ = weights as Record<string, number>;
export const computeClients = (i: EpisodeData['interactions']) =>
  i.likes * W_.like + i.comments * W_.comment + i.saves * W_.save + i.shares * W_.share + i.followers * W_.follow;

export const Episode: React.FC<{episode: EpisodeData}> = ({episode: ep}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const base = computeClients(ep.interactions);
  let value = base, lastStep = -99;
  const demo = ep.counterDemo;
  if (demo) {
    if (t >= demo.steps[0].at && t < demo.resetAt) {
      value = 0;
      for (const s of demo.steps) if (t >= s.at) { value += W_[s.type]; lastStep = s.at; }
    } else if (t >= demo.resetAt) lastStep = demo.resetAt;
  }
  const pulse = (t - lastStep) * fps;
  const endOp = ep.endCard ? interpolate(t, [ep.endCard.at, ep.endCard.at + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const disOp = interpolate(t, [ep.disclaimer.from, ep.disclaimer.from + 0.6], [0, 0.75], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.cream}}>
      {ep.scenes.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.round((s.end - s.start) * fps)}>
          <SceneView scene={s} dialogue={ep.dialogue} />
        </Sequence>
      ))}
      {demo && <RuleIcons steps={demo.steps} resetAt={demo.resetAt} />}
      <DayBadge day={ep.day} total={ep.totalDays} />
      <ClientCounter value={value} pulse={pulse} />
      <Captions dialogue={ep.dialogue} />
      {ep.endCard && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 430, display: 'flex', justifyContent: 'center', opacity: endOp}}>
          <div style={{background: C.yellow, border: `6px solid ${C.navy}`, borderRadius: 40, padding: '16px 44px', fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.navy}}>{ep.endCard.text}</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 330, textAlign: 'center', fontFamily: FONT, fontSize: 28, color: C.navy, opacity: disOp}}>{ep.disclaimer.text}</div>
      <AudioLayer ep={ep} />
    </AbsoluteFill>
  );
};

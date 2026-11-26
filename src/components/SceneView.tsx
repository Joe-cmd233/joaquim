import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Camera} from './Camera';
import {Studio} from './Studio';
import {Character} from './Character';
import {Transition} from './Transition';
import {activeCaption} from './Captions';
import type {Scene, Caption} from '../types';

const latest = (keys: Scene['keys'], t: number, field: 'expression' | 'lookAt' | 'screen' | 'pose', fallback: string) => {
  let v = fallback;
  for (const k of keys) if (k.at <= t && k[field]) v = k[field] as string;
  return v;
};

export const SceneView: React.FC<{scene: Scene; dialogue: Caption[]}> = ({scene, dialogue}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = scene.start + f / fps;
  const expression = latest(scene.keys, t, 'expression', 'neutral');
  const lookAt = latest(scene.keys, t, 'lookAt', 'camera');
  const screen = latest(scene.keys, t, 'screen', 'blank');
  const pose = latest(scene.keys, t, 'pose', scene.pose);
  const talking = activeCaption(dialogue, t)?.speaker === 'PERSONAGEM';
  const b = scene.board;
  const progress = b ? (b.to <= b.from ? 1 : Math.min(1, Math.max(0, (t - b.from) / (b.to - b.from)))) : 0;
  return (
    <>
      <Camera from={scene.camera.from} to={scene.camera.to} duration={(scene.end - scene.start) * fps} origin={scene.origin}>
        <Studio desk={scene.desk} screen={screen} board={b ? {text: b.text, progress} : null}>
          <Character x={scene.characterX} expression={expression} lookAt={lookAt} pose={pose} talking={talking} writeProgress={progress} />
        </Studio>
      </Camera>
      <Transition kind={scene.transition} />
    </>
  );
};

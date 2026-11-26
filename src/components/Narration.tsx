import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import type {EpisodeData} from '../types';

// Áudios de narração (por cena), trilha e SFX. Arquivos ficam em /public.
export const AudioLayer: React.FC<{ep: EpisodeData}> = ({ep}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {ep.music && <Audio src={staticFile(ep.music)} volume={0.25} loop />}
      {ep.scenes.map((s) => s.narrationFile && (
        <Sequence key={s.id} from={Math.round(s.start * fps)}><Audio src={staticFile(s.narrationFile)} /></Sequence>
      ))}
      {ep.sfx.map((x, i) => (
        <Sequence key={i} from={Math.round(x.at * fps)}><Audio src={staticFile(x.file)} volume={0.5} /></Sequence>
      ))}
    </>
  );
};

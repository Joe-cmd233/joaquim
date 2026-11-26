import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Episode';
import {episodes} from './data/episodes';
import {FPS, W, H} from './config';

export const Root: React.FC = () => (
  <>
    {episodes.map((ep) => (
      <Composition
        key={ep.id}
        id={ep.id}
        component={Episode}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={Math.round(ep.scenes[ep.scenes.length - 1].end * FPS)}
        defaultProps={{episode: ep}}
      />
    ))}
  </>
);

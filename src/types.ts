export type Interactions = {likes: number; comments: number; saves: number; shares: number; followers: number};
export type Caption = {speaker: 'NARRADOR' | 'PERSONAGEM'; text: string; from: number; to: number};
export type Key = {at: number; expression?: string; lookAt?: string; screen?: string; pose?: string};
export type CamPose = {zoom: number; x: number; y: number};
export type Scene = {
  id: string; start: number; end: number; pose: string; characterX: number; desk: boolean;
  origin?: [number, number]; camera: {from: CamPose; to: CamPose};
  keys: Key[]; board?: {text: string; from: number; to: number} | null;
  transition: 'none' | 'wipe'; narrationFile: string | null;
};
export type Step = {at: number; type: 'like' | 'comment' | 'save' | 'share' | 'follow'};
export type EpisodeData = {
  id: string; title: string; day: number; totalDays: number;
  interactions: Interactions;
  counterDemo?: {steps: Step[]; resetAt: number};
  dialogue: Caption[]; scenes: Scene[];
  sfx: {at: number; file: string}[];
  music: string | null;
  endCard?: {at: number; text: string};
  disclaimer: {from: number; text: string};
};

import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {EdgeTTS} from 'node-edge-tts';
import ffmpeg from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';
const episode = JSON.parse(fs.readFileSync(process.argv[2] || 'ep01.json','utf8'));
const base = episode.id.toLowerCase();
const dir = path.resolve('out', `${base}-dub`);
fs.mkdirSync(dir,{recursive:true});
const run = args => execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});
const duration = Math.max(...episode.scenes.map(s=>s.end));
const voices = {NARRADOR: process.env.NARRATOR_VOICE || 'pt-BR-AntonioNeural', PERSONAGEM: process.env.CHARACTER_VOICE || 'pt-BR-FabioNeural'};
const files=[];
for (const [i,line] of episode.dialogue.entries()) {
 const raw=path.join(dir,`raw-${i}.mp3`), wav=path.join(dir,`line-${i}.wav`);
 const tts=new EdgeTTS({voice:voices[line.speaker],lang:'pt-BR',outputFormat:'audio-24khz-48kbitrate-mono-mp3'});
 console.log(`Gerando ${i+1}/${episode.dialogue.length}: ${line.speaker}`);
 await tts.ttsPromise(line.text,raw);
 const actual=Number(execFileSync(ffprobe.path,['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',raw],{encoding:'utf8'}).trim());
 const target=line.to-line.from;
 if (!(actual>0 && target>0)) throw new Error('Duração inválida');
 let ratio=actual/target; const filters=[];
 while(ratio>2){filters.push('atempo=2');ratio/=2;}
 while(ratio<0.5){filters.push('atempo=0.5');ratio/=0.5;}
 filters.push(`atempo=${ratio}`, 'apad',`atrim=duration=${target}`,`adelay=${Math.round(line.from*1000)}:all=1`);
 run(['-i',raw,'-af',filters.join(','),'-ar','48000','-ac','1',wav]); files.push(wav);
}
const voice=path.join('out',`${base}-voz.wav`);
run([...files.flatMap(f=>['-i',f]),'-filter_complex',`amix=inputs=${files.length}:normalize=0,apad,atrim=duration=${duration}`,'-ar','48000',voice]);
const video=process.argv[3] || path.join('out',`${base}.mp4`);
const output=path.join('out',`${base}-dublado.mp4`);
if(fs.existsSync(video)){
 const streams=JSON.parse(execFileSync(ffprobe.path,['-v','error','-show_streams','-of','json',video],{encoding:'utf8'})).streams;
 const hasAudio=streams.some(s=>s.codec_type==='audio');
 const mix=hasAudio?['-filter_complex','[0:a]volume=0.35[sfx];[sfx][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]','-map','[a]']:['-map','1:a'];
 run(['-i',video,'-i',voice,'-map','0:v:0',...mix,'-c:v','copy','-c:a','aac','-b:a','192k',output]);
 console.log(`Vídeo: ${output}`);
}else console.log(`Vídeo original não encontrado: ${video}. Faixa de voz criada: ${voice}`);

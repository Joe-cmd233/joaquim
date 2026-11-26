// Gera efeitos sonoros simples (WAV) em public/audio/sfx
import fs from 'fs';
const SR = 44100;
function write(name, gen, dur) {
  const n = Math.floor(SR * dur);
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, gen(i / SR, i / n))) * 0.6;
    b.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.mkdirSync('public/audio/sfx', {recursive: true});
  fs.writeFileSync(`public/audio/sfx/${name}.wav`, b);
}
write('pop', (t, p) => Math.sin(2 * Math.PI * (600 + 500 * p) * t) * Math.exp(-t * 18), 0.25);
write('ding', (t) => (Math.sin(2 * Math.PI * 1318 * t) + 0.5 * Math.sin(2 * Math.PI * 1976 * t)) * Math.exp(-t * 6), 0.7);
write('whoosh', (t, p) => (Math.random() * 2 - 1) * Math.sin(Math.PI * p) * 0.5, 0.5);
write('reset', (t, p) => Math.sin(2 * Math.PI * (700 - 450 * p) * t) * Math.exp(-t * 5), 0.5);
console.log('SFX gerados em public/audio/sfx');

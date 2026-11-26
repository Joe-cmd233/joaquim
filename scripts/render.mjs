// Uso: node scripts/render.mjs Ep02
import {spawnSync} from 'child_process';
const id = process.argv[2] || 'Ep01';
const r = spawnSync('npx', ['remotion', 'render', 'src/index.ts', id, `out/${id.toLowerCase()}.mp4`, '--codec=h264'], {stdio: 'inherit'});
process.exit(r.status ?? 1);

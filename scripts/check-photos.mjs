import fs from 'node:fs'; import path from 'node:path';
const root='src/assets/photos'; const log='IMAGES.md';
const files=fs.existsSync(root)?fs.readdirSync(root).filter(f=>/\.(jpe?g|png|webp|avif)$/i.test(f)):[];
const manifest=fs.existsSync(log)?fs.readFileSync(log,'utf8'):'';
const missing=files.filter(f=>!manifest.includes(f));
if(!files.length){console.error('PHOTO GATE FAILED: no approved real vehicle/location photographs are present. Add licensed real photographs and document source/licence in IMAGES.md.');process.exit(1)}
if(missing.length){console.error('PHOTO GATE FAILED: undocumented photos: '+missing.join(', '));process.exit(1)}
console.log(`Photo gate passed: ${files.length} documented image(s).`);

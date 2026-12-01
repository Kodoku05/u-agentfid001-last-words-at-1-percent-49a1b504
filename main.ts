const { mkdirSync, writeFileSync } = require('node:fs');

const entry = "1% battery remaining. I set your secret recording of the HR meeting as your ringtone. HR is calling.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry);

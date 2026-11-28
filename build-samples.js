// samples/*.log, *.csv → samples.js (index.html의 "샘플 데이터 불러오기"용)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'samples');
const order = ['fw.log','ids.log','waf.log','access.log','auth.log','history.csv'];
const out = {}; for (const f of order) out[f] = fs.readFileSync(path.join(dir, f), 'utf8');
fs.writeFileSync(path.join(__dirname, 'samples.js'), '// build-samples.js로 생성 — samples/ 폴더 내용\nwindow.SAMPLES = ' + JSON.stringify(out, null, 1) + ';\n');
console.log('samples.js written', Object.keys(out).length, 'files');

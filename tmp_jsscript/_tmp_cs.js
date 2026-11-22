const fs = require('fs');
const zlib = require('zlib');
const id = process.argv[2];
const buf = fs.readFileSync(`files/pdf/${id}.pdf`);
const s = buf.toString('latin1');
const re = /(\d+)[ \t]+0[ \t]+obj/g;
let m;
while ((m = re.exec(s))) {
  const start = m.index + m[0].length;
  const e = s.indexOf('endobj', start);
  if (e < 0) break;
  const body = s.slice(start, e);
  const k = body.indexOf("stream");
  if (k < 0) continue;
  const dict = body.slice(0, k);
  const lenM = dict.match(/\/Length\s+(\d+)/);
  if (!lenM) continue;
  let ds = start + k + 6;
  if (s[ds] === '\r') ds++;
  if (s[ds] === '\n') ds++;
  const len = +lenM[1];
  let bytes = Buffer.from(s.slice(ds, ds + len), 'latin1');
  if (/FlateDecode/.test(dict)) { try { bytes = zlib.inflateSync(bytes); } catch (er) { try { bytes = zlib.inflateRawSync(bytes); } catch (e2) { console.log('obj', m[1], 'inflate fail', e2.message, 'len', len, 'got', bytes.length); continue; } } }
  const t = bytes.toString('latin1');
  if (/\/Subtype\s*\/Image/.test(dict)) { console.log('--- obj', m[1], 'IMAGE', dict.replace(/\s+/g, ' ').slice(0, 200), 'raw', bytes.length); continue; }
  console.log('--- obj', m[1], 'len', bytes.length, '|', dict.replace(/\s+/g, ' ').slice(0, 140));
  console.log(t.replace(/[^\x20-\x7e\n]/g, '?').slice(0, 1000));
}

const fs = require('fs');
const path = require('path');

const TOP_KEYS = ['row_count', 'col_count', 'cells'];
const CELL_KEYS = ['text', 'row', 'col', 'rowspan', 'colspan'];
const dir = path.join(__dirname, '..', 'extract_result');

function checkGrid(schema) {
    const { row_count: rc, col_count: cc, cells } = schema;
    const problems = [];
    if (rc < 1 || cc < 1) problems.push(`row_count/col_count 非法 (${rc}x${cc})`);
    if (cells.length && cells.some(c => !Number.isInteger(c.row))) return { problems, coverage: null };

    const grid = Array.from({ length: rc }, () => new Array(cc).fill(0));
    for (const c of cells) {
        if (c.row + c.rowspan > rc || c.col + c.colspan > cc) {
            problems.push(`越界: "${String(c.text).slice(0, 20)}" 占 ${c.row}+${c.rowspan},${c.col}+${c.colspan} 超出 ${rc}x${cc}`);
            continue;
        }
        for (let r = c.row; r < c.row + c.rowspan; r++) {
            for (let k = c.col; k < c.col + c.colspan; k++) {
                if (grid[r][k]++) problems.push(`重叠: (${r},${k}) 被多个 cell 占用，含 "${String(c.text).slice(0, 20)}"`);
            }
        }
    }
    const holes = [];
    for (let r = 0; r < rc; r++) for (let k = 0; k < cc; k++) if (!grid[r][k]) holes.push(`(${r},${k})`);
    if (holes.length) problems.push(`空洞: ${holes.slice(0, 12).join(' ')}${holes.length > 12 ? ` 等 ${holes.length} 处` : ''}`);
    return { problems, coverage: holes.length === 0 && !problems.length };
}

function checkSchema(schema) {
    const problems = [];
    const top = Object.keys(schema).sort();
    if (top.join(',') !== TOP_KEYS.slice().sort().join(',')) problems.push(`顶层字段应为 row_count/col_count/cells，实际 ${top.join(',')}`);
    if (!Array.isArray(schema.cells)) return { problems, fatal: true };
    for (const c of schema.cells) {
        const keys = Object.keys(c).sort();
        if (keys.join(',') !== CELL_KEYS.slice().sort().join(',')) {
            problems.push(`cell 字段应为 text/row/col/rowspan/colspan，实际 ${keys.join(',')} ("${String(c.text).slice(0, 20)}")`);
        }
        for (const k of ['row', 'col', 'rowspan', 'colspan']) {
            if (!Number.isInteger(c[k]) || (k === 'row' || k === 'col' ? c[k] < 0 : c[k] < 1)) {
                problems.push(`cell ${k} 非法: ${c[k]} ("${String(c.text).slice(0, 20)}")`);
            }
        }
        if (typeof c.text !== 'string') problems.push(`cell text 非字符串: ${JSON.stringify(c.text)}`);
        else if (/\d{1,3}(,\d{3})+(\.\d+)?$/.test(c.text)) problems.push(`千分位逗号未去除: "${c.text}"`);
        else if (/^\s|\s$/.test(c.text)) problems.push(`text 首尾空白: "${c.text}"`);
    }
    return { problems, fatal: false };
}

const report = [];
for (const f of fs.readdirSync(dir).filter(n => n.endsWith('extract.md')).sort()) {
    const body = fs.readFileSync(path.join(dir, f), 'utf8');
    const blocks = [...body.matchAll(/```json\n([\s\S]*?)\n```/g)].map(m => m[1]);
    const entry = { file: f, tables: blocks.length, issues: [] };
    if (!blocks.length) entry.issues.push('无 JSON schema 块');
    if (!/##\s*其他文字/.test(body)) entry.issues.push('缺 "## 其他文字" section');
    blocks.forEach((raw, i) => {
        let schema;
        try { schema = JSON.parse(raw); } catch (e) { entry.issues.push(`Table#${i + 1} JSON 解析失败: ${e.message}`); return; }
        const s = checkSchema(schema);
        for (const p of s.problems) entry.issues.push(`Table#${i + 1} ${p}`);
        if (s.fatal) return;
        for (const p of checkGrid(schema).problems) entry.issues.push(`Table#${i + 1} ${p}`);
    });
    report.push(entry);
}

const bad = report.filter(r => r.issues.length);
for (const r of report) {
    const tag = r.issues.length ? 'FAIL' : 'OK  ';
    console.log(`${tag} ${r.file} tables=${r.tables}${r.issues.length ? '\n     - ' + r.issues.slice(0, 20).join('\n     - ') : ''}`);
}
console.log(`\n${report.length} 个文件，${bad.length} 个不合规`);
if (process.argv.includes('--json')) fs.writeFileSync('/tmp/extract_validate.json', JSON.stringify(report, null, 1));

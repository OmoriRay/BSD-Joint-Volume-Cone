import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function read(file) {
  const raw = readFileSync(file, 'latin1');
  assert.doesNotMatch(raw, /[^\t\n\r\x20-\x7e]/, file + ' contains non-ASCII or control bytes');
  return raw.replaceAll('\r\n', '\n');
}

function checkTree(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    assert.doesNotMatch(entry.name, /[^\x20-\x7e]/, 'non-ASCII filename');
    const path = join(dir, entry.name);
    if (entry.isDirectory()) checkTree(path);
    else if (!/\.(?:aux|log|out|toc|synctex\.gz|fls|fdb_latexmk)$/.test(path)
        && !(dir === 'paper' && path.endsWith('.pdf'))) read(path);
  }
}

function checkPaper(file, metadata) {
  const source = read(file);
  const tex = source.replace(/(?<!\\)%.*/g, '');
  const matches = pattern => Array.from(tex.matchAll(pattern), m => m[1]);
  const labels = matches(/\\label\{([^}]+)\}/g);
  const refs = matches(/\\(?:ref|eqref|pageref|autoref)\*?\{([^}]+)\}/g);
  const keys = matches(/\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}/g);
  const cites = matches(/\\cite(?:\[[^\]]*\])?\{([^}]+)\}/g)
    .flatMap(group => group.split(',').map(key => key.trim()));
  assert.equal(new Set(labels).size, labels.length, 'duplicate label in ' + file);
  assert.equal(new Set(keys).size, keys.length, 'duplicate citation key in ' + file);
  assert.deepEqual(refs.filter(key => !labels.includes(key)), [], 'unresolved references in ' + file);
  assert.deepEqual(cites.filter(key => !keys.includes(key)), [], 'unresolved citations in ' + file);
  assert.deepEqual(keys.filter(key => !cites.includes(key)), [], 'uncited entries in ' + file);
  const names = keys.map(key => key.toLowerCase());
  assert.deepEqual(names, [...names].sort(), 'bibliography out of order in ' + file);
  assert.deepEqual(keys, ['BSD', 'RH']);
  for (const key of keys) assert.ok(tex.includes('\\bibitem[' + key + ']{' + key + '}\nOpenAI,'));
  const stack = [];
  for (const [, token, name] of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
    if (token === 'begin') stack.push(name);
    else assert.equal(stack.pop(), name, 'unmatched environment ' + name + ' in ' + file);
  }
  assert.deepEqual(stack, [], 'unclosed environments in ' + file);
  const pairs = { '}': '{', '\\)': '\\(', '\\]': '\\[' };
  for (const [token] of tex.matchAll(/\\[()[\]]|(?<!\\)[{}]/g)) {
    if (token in pairs) assert.equal(stack.pop(), pairs[token], 'unmatched ' + token + ' in ' + file);
    else stack.push(token);
  }
  assert.deepEqual(stack, [], 'unclosed groups in ' + file);
  assert.deepEqual(matches(/\\begin\{theorem\}\[[^\]]+\]\\label\{([^}]+)\}/g),
    ['thm:A', 'thm:B', 'thm:C', 'thm:D', 'thm:E', 'thm:F']);
  const tags = matches(/\\tag\{([^}]+)\}/g);
  assert.deepEqual(tags.slice().sort(), [...'1234567ABCDEFGHIJKLMNPQRS']);
  for (const label of ['leaf', 'gap', 'split', 'zero', 'increment', 'lower', 'weights',
    'triangle', 'forest', 'cut', 'iteration', 'divisionfree', 'hessian', 'model', 'mean',
    'twotest', 'self', 'support']) {
    assert.ok(labels.includes('eq:' + label), 'missing equation ' + label);
  }
  for (const field of [
    'pdftitle={' + metadata.title + '}', ']{' + metadata.title + '}',
    '\\date{December 24, 2026 (v' + metadata.version + ')}',
    '\\subjclass[2020]{Primary 11G40; Secondary 14G10, 15B48, 05C05}',
    '\\tableofcontents', '\\section{Conditional scope and upstream interface}',
    '\\section*{AI assistance disclosure}', '(8.28)', '(8.45)', '(10.40)',
    'hypertexnames=false', 'prop:block', 'prop:all', 'prop:two', 'prop:fixed',
    'prop:adjacent', 'eq:twotest', 'eq:self', 'eq:support', 'hm<s<2d-h',
    '0.646849384240', '0.646849384270', '0.556239148', '0.556239149',
    '\\frac{391}{602}', '(t-r/u)_+', '\\|L\\|_{\\op}',
  ]) assert.ok(tex.includes(field), 'missing ' + field + ' in ' + file);
  const fingerprints = matches(/([A-F0-9]{32}\\\\\n[A-F0-9]{32})/g)
    .map(pair => pair.replace('\\\\\n', ''));
  assert.deepEqual(fingerprints, [
    'AA26EC0068ED70E5C10946955C071B14E724C1193859699F76F7AA595C60E756',
    '54F32184EB39B15C5A567D847C6425FC6E8799BA484889BAF247D7A4FD237830',
  ]);
  assert.doesNotMatch(tex, /\\(?:input|include|bibliography)\s*\{/);
  console.log(file, { labels: labels.length, refs: refs.length, cites: cites.length, entries: keys.length });
  return source;
}

checkTree('.');
for (const file of ['.github/workflows/ci.yml', '.gitignore']) read(file);
const metadata = JSON.parse(read('.zenodo.json'));
assert.match(metadata.version, /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/);
assert.equal(metadata.version, '2.0.0');
assert.equal(metadata.publication_date, '2026-12-24');
assert.deepEqual(metadata.creators.map(author => author.name), ['OpenAI', 'Gemini', 'omoriray']);
const readme = read('README.md');
assert.ok(readme.startsWith('# ' + metadata.title + '\n'));
assert.ok(readme.includes('source-v' + metadata.version + '-'));
assert.ok(readme.includes('Version ' + metadata.version + ', December 24, 2026'));
assert.equal(metadata.title, 'Joint Volume Outside the Positive Semidefinite Cone: Slope Spectral Gaps, Exact Forest Formulas, and Obstructions');
assert.equal(metadata.publication_type, 'preprint');
assert.ok(readme.includes('OpenAI, Gemini, and omoriray'));
const citation = read('CITATION.cff');
for (const field of ['cff-version: 1.2.0', 'title: "' + metadata.title + '"',
  'version: "' + metadata.version + '"', 'date-released: "' + metadata.publication_date + '"']) {
  assert.ok(citation.split('\n').includes(field), 'missing citation field ' + field);
}
for (const value of ['0.646849384240', '0.646849384270', '0.556239148', '0.556239149']) {
  for (const source of [citation, metadata.description, readme]) assert.ok(source.includes(value), value);
}
const authors = metadata.creators.map(creator => creator.name);
assert.deepEqual([...citation.matchAll(/^ +- name: "([^"]+)"$/gm)].map(m => m[1]), [...authors, ...authors]);
assert.ok(read('LICENSE').trim().length > 0);

// Cross-multiply the two chords and the strict comparisons using integers.
assert.equal(640 * (40 - 5 - 16), 19 * 16 * 40);
assert.equal((19 * 4 - 20) * 15, 7 * 20 * 6);
assert.equal((640 * 7 - 2 * 19 * 15) * 896, 391 * 2 * 640 * 7);
assert.equal(64 * 602, 43 * 896);
assert.ok(391 * 20 < 13 * 602 && 13 * 3 < 2 * 20);
assert.ok(7 * 640 < 19 * 288);

// Round 7, Section 8. Exact fixed-point bounds, triangle discriminant,
// ranks 2..1000 and Bernstein coefficients on 50,000 subintervals.
{
const S=10n**12n, lines=[[0,1000000000000],[764311837,921864554000],[780569030,919768918000],[937597549,911912082000],[1155500379,902077571000],[1464339200,889594360000],[1925217917,873178560000],[2663651324,850518060000],[3976221118,816958857000],[6736745249,761354979000],[14862961820,646849384240]].map(row=>row.map(BigInt))
function check(x){if(!x) throw Error("invalid")}
for(let i=1;i<lines.length;i++){
 const [a,b]=lines[i],[p,q]=lines[i-1],g=S-2n*p,h=S*S-2n*q*a,j=4n*S*S-2n*q*b
 check(g>0n && h>0n && j>0n && 4n*g*g*a*h*b*j>=(g*(a*j+b*h)-S**4n)**2n)
}
const [a,b]=lines.at(-1)
check(lines.every(([x,y])=>4n*x+3n*y>=2n*S && x>=0n && y>0n && y<=S))
check(4n*a+3n*b===2n*S && lines.every(([x,y])=>2n*x+y>=2n*a+b))
const k=[29377644,23737986,20744700,18763811,17311614,16180699,15263894,14498993,13846878,13281399,12782521,12267176].map(BigInt), U=10n**16n
let v=0n
for(let i=k.length-2;i>=0;i--){
 const x=k[i],y=k[i+1]
 check(x>y && x*x*1000n<87n*U && y*y*1000n<57n*U)
 v=S*S*(2n*x*y*U-(U+4n*x*x)*y*y)/(U*U*(S-2n*v))
 check(v>0n && v*U<=S*x*x)
}
console.log(v.toString(),String((S-2n*v)*2n*U/(3n*U-4n*k[0]**2n)))
check((S-2n*v)*2n*U<646849384270n*(3n*U-4n*k[0]**2n))
{
const [u,v,q,w,K,M]=[146457484n,184757920n,747318128n,681238713n,1000000000n,556239149n]
const z=K-v, s=z*(K-u), e=u*v, c=(K-q)**2n*v+(K-w)**2n*u
// a=z/K, S0=s/K^2, C0=c/(K*e), N=n/(2*z*K^3), D=d/(z*K)
const n=2n*z*z*q*q+w*w*K*K-2n*z*K*q*w, d=2n*z*K-w*w
// P scaled by z*K^4*e
const A=2n*M*K*K*c*z, B=2n*n*K*e-M*(K*K*d*e+2n*s*c*z), C=M*s*d*e-n*K*e
check(2n*s>K*K && 3n*e*w*w<z*(3n*K*e-c))
check(A>0n && B*B<4n*A*C)
const disc=B*B-4n*A*C, scale=z*K**4n*e
check(-91n*scale**2n < disc*10n**11n && disc*10n**11n < -90n*scale**2n)
console.log(String(disc))
for(let r=2n;r<=1000n;r++){
 // h=1/(2r^2), compare with old chord
 check((4n*r**3n*(r-1n)-2n*r+1n)*(r+1n)<2n*r*r*(2n*r**3n-2n*r-1n))
}
}
{
const K=1000000000n, n=289806000n, h=556239148n
const a=K*h,b=(4n*K-8n*n)*h,c=n*h,d=K*(2n*K-4n*n),e=4n*d-8n*n*h
const f=(2n*K-4n*n)*h,j=(8n*K-8n*n)*h
const P=[4n*a*c-f*f,4n*(a*d+b*c)-2n*f*j,4n*(a*e+b*d)-j*j,4n*b*e]
const G=100000n
check(b>0n && e>0n && h<2n*K-4n*n && 2n*n<K)
function val(x){return ((P[3]*x+P[2]*G)*x+P[1]*G*G)*x+P[0]*G**3n}
function der(x){return (3n*P[3]*x+2n*P[2]*G)*x+P[1]*G*G}
for(let i=0n;i<=G/2n;i++){
 const y=3n*val(i),dy=der(i)
 check(y>0n && y+dy>0n && y-dy>0n)
}
}
console.log("OK")
assert.equal(b, 646849384240n);
assert.equal(v, 70689037040n);
}

// Independent integer check of (5) on J - h*r*S. For a real matrix,
// the coefficient of a permutation is its sign times r^(cycle count).
function quadraticCoefficient(r) {
  const n = r + 1;
  const indices = Array.from({ length: n }, (_, i) => i);
  const weights = indices.map(i => indices.map(j => i === j ? 0 : 1 + (i + j + i*j) % 4));
  const degrees = weights.map(row => row.reduce((sum, w) => sum + w, 0));
  const permutation = [];
  let coefficient = 0;
  function visit(linear, quadratic) {
    const i = permutation.length;
    if (i < n) {
      for (const j of indices) {
        if (permutation.includes(j)) continue;
        const entry = i === j ? degrees[i] : r * weights[i][j];
        permutation.push(j);
        visit(linear - entry, quadratic - linear * entry);
        permutation.pop();
      }
      return;
    }
    const seen = new Set();
    let cycles = 0;
    for (const j of indices) {
      if (seen.has(j)) continue;
      cycles++;
      for (let k = j; !seen.has(k); k = permutation[k]) seen.add(k);
    }
    coefficient += (-1) ** (n - cycles) * r ** cycles * quadratic;
  }
  visit(0, 0);
  const sumSquares = values => values.reduce((s, v) => s + v*v, 0);
  const factorial = indices.slice(1).reduce((p, i) => p*i, 1);
  const prediction = r*r * factorial * (sumSquares(degrees) - r * sumSquares(weights.flat())) / 2;
  assert.equal(coefficient, prediction, 'quadratic variation at rank ' + r);
  return coefficient;
}
assert.deepEqual([2, 3, 4, 5, 6].map(quadraticCoefficient), [-8, -540, -11520, -171000, -2540160]);

const main = checkPaper('paper/main.tex', metadata);
const submission = checkPaper('paper/tlms-submission.tex', metadata);
const byline = '\\author{OpenAI}\n\\author{Gemini}\n\\author{omoriray}';
const placeholder = [
  '\\author{[Human Author(s)]}',
  '% \\address{[Institution and postal address]}',
  "% \\email{[Corresponding author's email]}",
].join('\n');
const pdf = 'pdfauthor={OpenAI, Gemini, and omoriray}';
assert.equal(main.split(pdf).length, 2);
assert.ok(main.includes(byline + '\n\\date{'));
assert.ok(main.indexOf(pdf) < main.indexOf(byline) && main.indexOf(byline) < main.indexOf('\\begin{document}'));
const expected = main.replace(pdf, 'pdfauthor={[Human Author(s)]}').replace(byline, placeholder);
assert.ok(expected === submission, 'editions differ outside the two prescribed author blocks');
console.log('PASS v' + metadata.version + ' (ASCII, Theorems A-F, references, bibliography, environments, metadata, triangle arithmetic, scalar certificates, ranks 2..1000, 50000 Bernstein intervals, Hessian samples, two header hunks)');


import '../scripts/verify_certificates.mjs';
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
  assert.deepEqual(keys, ['Birch', 'Davenport', 'Gross', 'Hadamard', 'HornJohnson',
    'IwaniecKowalski', 'Kallenberg', 'Kolyvagin', 'BSD', 'RH', 'XIV', 'XV', 'XVIII',
    'PWW', 'Rockafellar', 'Silverman', 'WW', 'Wiles']);
  assert.doesNotMatch(source, /\.github|check\.mjs|Candidate\s+[AB]\b|0\.104295/);
  const stack = [];
  for (const [, token, name] of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
    if (token === 'begin') stack.push(name);
    else assert.equal(stack.pop(), name, 'unmatched environment ' + name + ' in ' + file);
  }
  assert.deepEqual(stack, [], 'unclosed environments in ' + file);
  const pairs = { '}': '{', '\\)': '\\(', '\\]': '\\[' };
  for (const [token] of tex.matchAll(/(?<!\\)\\[()[\]]|(?<!\\)[{}]/g)) {
    if (token in pairs) assert.equal(stack.pop(), pairs[token], 'unmatched ' + token + ' in ' + file);
    else stack.push(token);
  }
  assert.deepEqual(stack, [], 'unclosed groups in ' + file);
  assert.deepEqual(matches(/\\begin\{theorem\}\[[^\]]+\]\\label\{([^}]+)\}/g),
    ['thm:A', 'thm:B', 'thm:C', 'thm:D', 'thm:E', 'thm:F', 'thm:G', 'thm:H']);
  assert.deepEqual(matches(/\\noindent\\textbf\{\(A(\d+)\)\}/g), ['1', '2', '3', '4', '5', '6']);
  const tags = matches(/\\tag\{([^}]+)\}/g);
  assert.doesNotMatch(tex, /\\begin\{equation\}(?!\\tag)/);
  assert.deepEqual(tags.slice().sort(), ['22a', '24a', ...Array.from({length: 29}, (_, i) => String(i + 1)), 'A', 'B', 'C', 'C1', 'C2', 'C3', 'G1', ...'DEFGHIJKLMNPQRS'].sort());
  for (const label of ['envelope', 'vanish', 'positive', 'leaf', 'gap', 'split', 'zero', 'increment', 'lower', 'weights',
    'triangle', 'forest', 'cut', 'iteration', 'divisionfree', 'hessian', 'model', 'mean',
    'joint-spectrum', 'twotest', 'self', 'support', 'cross', 'ode', 'transfer', 'test', 'repeat', 'simplex',
    'triGram', 'aligned', 'energyshift', 'movingshift', 'frequency', 'pairing', 'strictcost', 'dual', 'saturation', 'lone', 'energyinc', 'mixed', 'rectangle', 'score', 'energy', 'single']) {
    assert.ok(labels.includes('eq:' + label), 'missing equation ' + label);
  }
  for (const field of [
    'pdftitle={' + metadata.title + '}', ']{' + metadata.title + '}',
    '\\date{January 1, 2027 (v' + metadata.version + ')}',
    '\\subjclass[2020]{Primary 11G40; Secondary 14G10, 15B48, 05C05}',
    '\\tableofcontents', '\\section{Conditional scope and upstream interface}',
    '\\section*{AI assistance disclosure}', '(8.28)', '(8.45)', '(10.40)',
    'hypertexnames=false', 'prop:cross', 'prop:strict', 'prop:shift', 'prop:equal', 'prop:test',
    'Four tiers of dependence', '(A1)--(A6)', '101/376', '1/24', '1/12',
    'prop:wavebarrier', 'prop:merge', 'prop:localcost', 'prop:atomless', 'prop:threepass',
    'prop:mixedcycle', 'prop:complexsplit', '\\tag{22a}\\label{eq:blind}', '\\tag{24a}\\label{eq:ray}',
    'Bernstein coefficients', '\\subsection*{Data and Code Availability}', '0.493763501049512', '0.493763501049513', '0.0000554488', '0.0000554490', '0.0000462135', '0.0000462137',
    'sec:rates', 'sec:joint', 'Cubic CM wave barrier', 'Non-CM high-gain mass',
    'prop:shares', 'sec:shares', 'lem:hinges', '2\\delta_b', 'prop:frequency', 'prop:sums', 'prop:flags', 'lem:osc',
    'sec:margin', 'sec:cmrigid', 'sec:quotient', '9\\sqrt3-14', 'prop:variance', 'app:strict', 'prop:shiftenergy', '0.493763501050', '1.432614', '1.357314', 'st:11.1', '(11.8)', '(11.9)', '46998',
    '45702--45720', 'w_L=\\mu_{P_L}+r', 'Human authors must verify', 'prop:block', 'prop:all', 'prop:two', 'prop:fixed',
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
assert.equal(metadata.version, '8.1.0');
assert.equal(metadata.publication_date, '2027-01-01');
assert.deepEqual(metadata.creators.map(author => author.name), ['OpenAI', 'Gemini', 'omoriray']);
const readme = read('README.md');
assert.ok(readme.includes('[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25589661.svg)](https://doi.org/10.5281/zenodo.25589661)'));
assert.ok(readme.startsWith('# ' + metadata.title + '\n'));
assert.ok(readme.includes('### Version ' + metadata.version.split('.')[0] + ' results'));
assert.ok(readme.includes('source-v' + metadata.version + '-'));
assert.ok(readme.includes('Version ' + metadata.version + ', January 1, 2027'));
assert.equal(metadata.title, 'Joint Volume Outside the Positive Semidefinite Cone: Slope Spectral Gaps, Exact Forest Formulas, and Obstructions');
assert.equal(metadata.publication_type, 'preprint');
assert.ok(readme.includes('OpenAI, Gemini, and omoriray'));
assert.doesNotMatch(readme, /Candidate\s+[AB]\b/);
const citation = read('CITATION.cff');
for (const field of ['cff-version: 1.2.0', 'title: "' + metadata.title + '"',
  'version: "' + metadata.version + '"', 'date-released: "' + metadata.publication_date + '"']) {
  assert.ok(citation.split('\n').includes(field), 'missing citation field ' + field);
}
for (const value of ['0.493763501050', '1.432614', '1.357314', '1/2', '6 - 4 sqrt(2)', 'four-vertex']) {
  for (const source of [citation, metadata.description, readme]) assert.ok(source.includes(value), value);
}
assert.ok(citation.includes('Paper 4, preprint v' + metadata.version + ', January 1, 2027.'));
const authors = metadata.creators.map(creator => creator.name);
assert.deepEqual([...citation.matchAll(/^ +- name: "([^"]+)"$/gm)].map(m => m[1]), [...authors, ...authors]);
assert.ok(read('LICENSE').trim().length > 0);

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
console.log('PASS v' + metadata.version + ' (ASCII, Theorems A-H, references, bibliography, environments, metadata, strict half-bound, shifted pivots, CM thresholds, scalar certificates, ranks 2..1000, 101/376 square completion, Hessian samples, Hadamard projections, energy shift, full spectrum, two-kernel sums, CM rigidity, wave barrier, disjoint bands, mixed cycles, lattice examples, joint spectrum, finite-width rates, uniform branch tests, dual sync)');


// Turns content/<lesson>/{guide.html,meta.json} into the files the site loads:
//   data/lessons.js      small summary of every lesson, loaded on every visit
//   data/<lesson>.js     the full text of one lesson, loaded when it is opened
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SECTIONS = { 1: 'mission', 2: 'gear', 3: 'guide', 4: 'shoot', 5: 'edit', 6: 'review', 7: 'business' };
const fail = (id, msg) => { throw new Error(`${id}: ${msg}`); };

// An SVG arrowhead is drawn only at the end of a path, so a path holding several lines
// gets one arrowhead. Splitting it gives every line its own.
const arrows = html => html.replace(/<path d="(M[^"]*M[^"]*)"([^>]*marker-end[^>]*)\/>/g, (_, d, rest) =>
  d.split(/(?=M)/).map(x => `<path d="${x.trim()}"${rest}/>`).join(''));

function split(id, html) {
  const out = {};
  let current = null;
  const doc = parse(arrows(html), { comment: false });
  const symbols = doc.querySelector('body > svg'); // shapes the diagrams share
  if (symbols) out.symbols = symbols.outerHTML;
  for (const page of doc.querySelectorAll('.page')) {
    for (const node of page.childNodes) {
      if (!node.tagName) continue;
      const badge = node.classList.contains('secnum') ? node : node.querySelector('.secnum');
      if (badge) {
        current = SECTIONS[badge.text.replace(/\D/g, '')] ?? fail(id, `unknown section "${badge.text}"`);
        badge.remove();
        if (badge === node) continue;
      }
      if (!current) continue; // the PDF cover; the site draws its own header
      const inner = node.classList.contains('spot') ? node.innerHTML : node.outerHTML;
      out[current] = (out[current] ?? '') + inner.trim() + '\n';
    }
  }
  for (const name of Object.values(SECTIONS)) if (!out[name]) fail(id, `guide.html has no "${name}" section`);
  return out;
}

function check(id, m, sections) {
  for (const k of ['level', 'number', 'title', 'tagline', 'time', 'pdf', 'skills', 'niches', 'terms', 'habit', 'quiz', 'keep', 'editTask'])
    if (m[k] === undefined) fail(id, `meta.json is missing "${k}"`);
  if (!existsSync(join(root, m.pdf))) fail(id, `PDF not found: ${m.pdf}`);
  const ids = new Set();
  for (const q of m.quiz) {
    if (!q.id || ids.has(q.id)) fail(id, `quiz id missing or repeated: ${q.id}`);
    ids.add(q.id);
    if (!Array.isArray(q.wrong) || q.wrong.length < 2 || !q.right || !q.why) fail(id, `quiz "${q.id}" is incomplete`);
  }
  return parse(sections.shoot).querySelectorAll('.shot').length || fail(id, 'no shots found');
}

const lessons = [];
for (const id of readdirSync(join(root, 'content')).sort()) {
  const dir = join(root, 'content', id);
  if (!existsSync(join(dir, 'meta.json'))) continue;
  const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8'));
  const sections = split(id, readFileSync(join(dir, 'guide.html'), 'utf8'));
  const shots = check(id, meta, sections);
  lessons.push({ id, shots, ...meta });
  writeFileSync(join(root, 'data', `${id}.js`), `LESSON_TEXT[${JSON.stringify(id)}] = ${JSON.stringify(sections)};\n`);
}
lessons.sort((a, b) => a.level - b.level || a.number - b.number);
writeFileSync(join(root, 'data', 'lessons.js'), `const LESSON_TEXT = {};\nconst LESSONS = ${JSON.stringify(lessons, null, 1)};\n`);
console.log(`Built ${lessons.length} lesson(s): ${lessons.map(l => `${l.id} (${l.shots} shots, ${l.quiz.length} questions)`).join(', ')}`);

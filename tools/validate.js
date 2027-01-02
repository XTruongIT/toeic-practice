#!/usr/bin/env node
/**
 * Automated data & syntax validator for toeic-practice.
 * Usage: node tools/validate.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const errors = [];
const warnings = [];

function err(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

function checkJsFile(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) { err(`Missing file: ${relPath}`); return null; }
  const src = fs.readFileSync(full, "utf8");
  try {
    new vm.Script(src, { filename: relPath });
  } catch (e) {
    err(`JS syntax error in ${relPath}: ${e.message}`);
    return null;
  }
  return src;
}

function loadWindowScript(relPath, sandbox) {
  const src = checkJsFile(relPath);
  if (!src) return false;
  try {
    vm.runInContext(src, sandbox, { filename: relPath });
    return true;
  } catch (e) {
    err(`Runtime load error in ${relPath}: ${e.message}`);
    return false;
  }
}

// 1. Validate HTML inline <script> blocks
const htmlFiles = [
  "index.html",
  "roadmap.html",
  "vocab.html",
  "listening.html",
  "practice.html",
  "toeic-reading-practice.html",
];
for (const hf of htmlFiles) {
  const full = path.join(ROOT, hf);
  if (!fs.existsSync(full)) { err(`Missing HTML: ${hf}`); continue; }
  const content = fs.readFileSync(full, "utf8");
  const scripts = [...content.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  scripts.forEach((m, idx) => {
    try {
      new vm.Script(m[1], { filename: `${hf}#script${idx}` });
    } catch (e) {
      err(`Inline JS syntax error in ${hf} <script>#${idx}: ${e.message}`);
    }
  });
}

// 2. Validate assets/app-shell.js
checkJsFile("assets/app-shell.js");

// 3. Load all data files into a clean VM sandbox
const sandbox = vm.createContext({ window: {}, console });
const dataScripts = [
  "data/roadmap-200.js",
  "data/ets2027-vocab.js",
  "data/ets2027-vocab-rich.js",
  "data/ets2027-ipa.js",
  "data/ets2027-audio.js",
  "data/ets2027-listening.js",
];
for (const ds of dataScripts) loadWindowScript(ds, sandbox);

// Load all Reading decks (ETS 2027 & ETS 2026)
const readingFiles = fs.readdirSync(path.join(ROOT, "data"))
  .filter(f => /^ets202[67]-test\d+\.js$/.test(f))
  .sort();
sandbox.window.EXT_DECKS = [];
for (const rf of readingFiles) {
  loadWindowScript("data/" + rf, sandbox);
}

// 4. Validate Reading decks (ETS 2026 & ETS 2027)
const decks = sandbox.window.EXT_DECKS || [];
const catCounts27 = {};
const catCountsAll = {};
for (const dk of decks) {
  const parts = (dk.data && dk.data.parts) || [];
  let qCount = 0;
  for (const p of parts) {
    const qs = [];
    if (Array.isArray(p.questions)) qs.push(...p.questions);
    if (Array.isArray(p.groups)) p.groups.forEach(g => { if (Array.isArray(g.questions)) qs.push(...g.questions); });
    if (Array.isArray(p.blocks)) {
      p.blocks.forEach(b => {
        if (b && b.q) qs.push(b.q);
        if (b && Array.isArray(b.questions)) qs.push(...b.questions);
        if (b && Array.isArray(b.qs)) qs.push(...b.qs);
      });
    }
    for (const q of qs) {
      qCount++;
      const opts = q.options || {};
      if (!q.answer || !opts[q.answer]) {
        err(`Reading ${dk.id} Q${q.num}: invalid/missing answer "${q.answer}"`);
      }
      if (q.cat) {
        catCountsAll[q.cat] = (catCountsAll[q.cat] || 0) + 1;
        if (dk.collection === "ets2027") catCounts27[q.cat] = (catCounts27[q.cat] || 0) + 1;
      }
    }
  }
  if (qCount === 0) warn(`Reading deck ${dk.id} has 0 questions`);
}

// 5. Validate Listening dataset (ETS 2027)
const lcData = sandbox.window.ETS2027_LISTENING_DATA;
let lcTotal = 0;
if (!lcData || !Array.isArray(lcData.tests) || lcData.tests.length === 0) {
  err("ETS2027_LISTENING_DATA missing or empty");
} else {
  for (const t of lcData.tests) {
    for (const q of (t.part1 || [])) {
      lcTotal++;
      if (!["A", "B", "C", "D"].includes(q.answer)) err(`LC T${t.test} P1 Q${q.num}: bad answer ${q.answer}`);
    }
    for (const q of (t.part2 || [])) {
      lcTotal++;
      if (!["A", "B", "C"].includes(q.answer)) err(`LC T${t.test} P2 Q${q.num}: bad answer ${q.answer}`);
    }
    for (const g of [...(t.part3 || []), ...(t.part4 || [])]) {
      for (const q of (g.qs || [])) {
        lcTotal++;
        if (!q.answer || !(q.options && q.options[q.answer])) {
          err(`LC T${t.test} Q${q.num}: invalid answer ${q.answer}`);
        }
      }
    }
  }
}

// 6. Validate Vocabulary + IPA + Audio files
const vocabData = sandbox.window.ETS2027_VOCAB_DATA || { tests: [] };
const ipaMap = sandbox.window.ETS2027_IPA || {};
const audioMap = sandbox.window.ETS2027_AUDIO || {};
const seenVocab = new Set();
let missingIpa = 0;
let missingAudioEntry = 0;
let missingAudioFile = 0;
for (const t of (vocabData.tests || [])) {
  for (const w of (t.words || [])) {
    const en = Array.isArray(w) ? w[0] : (w && w.en);
    const k = String(en || "").trim().toLowerCase();
    if (!k || seenVocab.has(k)) continue;
    seenVocab.add(k);
    const aud = audioMap[k];
    const hasIpa = !!(ipaMap[k] || (aud && aud.ipaUs));
    if (!hasIpa) missingIpa++;
    if (!aud || !aud.us) {
      missingAudioEntry++;
    } else if (!fs.existsSync(path.join(ROOT, aud.us))) {
      missingAudioFile++;
    }
  }
}
if (missingIpa > 0) err(`Vocab missing IPA: ${missingIpa} words`);
if (missingAudioEntry > 0) err(`Vocab missing audio entry in ets2027-audio.js: ${missingAudioEntry} words`);
if (missingAudioFile > 0) err(`Vocab missing MP3 files on disk: ${missingAudioFile} words`);

// 7. Validate Roadmap 60 days: action types, quizzes, and cross-drill limits
const rm = sandbox.window.TOEIC_ROADMAP_60;
const VALID_ACTIONS = new Set([
  "ets2027", "ets2027_vocab", "scroll_lesson", "scroll_lc_lesson",
  "cross", "listening", "lc", "scroll_syn", "scroll_quiz", "scroll_lc_quiz",
  "reading", "deck", "mistake", "cheat"
]);
let totalTasks = 0;
let totalQuiz = 0;
let crossChecked = 0;
if (!rm || !Array.isArray(rm.days) || rm.days.length !== 60) {
  err(`Roadmap should have 60 days, found ${rm && rm.days ? rm.days.length : 0}`);
} else {
  for (const d of rm.days) {
    for (const t of (d.tasks || [])) {
      totalTasks++;
      const act = t.action;
      if (!act || !act.type || !VALID_ACTIONS.has(act.type)) {
        err(`Day ${d.day} task "${t.id}": unsupported action type "${act && act.type}"`);
      }
      if (act && act.type === "cross") {
        crossChecked++;
        const cats = Array.isArray(act.cats) ? act.cats : [];
        const lim = act.limit || 12;
        const availAll = cats.reduce((s, c) => s + (catCountsAll[c] || 0), 0);
        if (availAll < lim) {
          err(`Day ${d.day} cross task "${t.id}": needs ${lim} Qs for [${cats.join(",")}] but only ${availAll} exist across ETS decks`);
        }
      }
    }
    for (const [qi, q] of (d.quiz || []).entries()) {
      totalQuiz++;
      if (!q.ans || !(q.opts && q.opts[q.ans])) {
        err(`Day ${d.day} Quiz Q${qi + 1}: invalid answer "${q.ans}"`);
      }
      if (q.skill === "listening" && !q.audioText) {
        err(`Day ${d.day} Quiz Q${qi + 1}: listening quiz missing audioText`);
      }
    }
  }
}

console.log("=== TOEIC-PRACTICE VALIDATION SUMMARY ===");
console.log(`HTML pages checked : ${htmlFiles.length}`);
console.log(`Reading decks      : ${decks.length}`);
console.log(`Listening Qs       : ${lcTotal}`);
console.log(`Unique Vocab words : ${seenVocab.size} (missing IPA: ${missingIpa}, missing audio: ${missingAudioEntry + missingAudioFile})`);
console.log(`Roadmap tasks      : ${totalTasks} (cross tasks verified: ${crossChecked})`);
console.log(`Roadmap quizzes    : ${totalQuiz}`);
console.log(`Warnings           : ${warnings.length}`);
warnings.forEach(w => console.log("  [WARN]", w));
console.log(`Errors             : ${errors.length}`);
errors.forEach(e => console.error("  [ERR]", e));

process.exit(errors.length > 0 ? 1 : 0);

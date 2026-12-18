'use strict';
/* v0.6.0 test runner (@Sam): run each test step sequentially with live output.
   On failure, emit ONE GitHub Actions ::error:: annotation (multi-line via
   %0A) with the step name, deduplicated key lines (FAIL/Error, Playwright
   locator / waiting-for / not-enabled / strict-mode / timeout / stack
   frames, with repeat counts) and a short deduplicated tail, so the
   failing locator survives Playwright retry spam on the run page without
   opening
   (login-gated) job logs. One annotation only: GitHub caps annotations
   per step at 10, so per-line annotations get truncated before the FAIL
   line. Exits non-zero on any failure. */
const { spawn } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const steps = [
  ['syntax storage.js', ['--check', 'storage.js']],
  ['syntax core-loop.js', ['--check', 'core-loop.js']],
  ['syntax app.js', ['--check', 'app.js']],
  ['syntax bank-listening.js', ['--check', 'bank-listening.js']],
  ['syntax bank-reading.js', ['--check', 'bank-reading.js']],
  ['syntax bank-writing-speaking.js', ['--check', 'bank-writing-speaking.js']],
  ['syntax bank-foundation.js', ['--check', 'bank-foundation.js']],
  ['syntax bank-path.js', ['--check', 'bank-path.js']],
  ['syntax bank-extra.js', ['--check', 'bank-extra.js']],
  ['syntax vocab.js', ['--check', 'vocab.js']],
  ['syntax vocab-manifest.js', ['--check', 'vocab-manifest.js']],
  ['syntax vocab-phrases.js', ['--check', 'vocab-phrases.js']],
  ['question-bank-test', ['scripts/question-bank-test.js']],
  ['vocab-bank-test', ['scripts/vocab-bank-test.js']],
  ['path-coverage-test', ['scripts/path-coverage-test.js']],
  ['core-loop-test', ['scripts/core-loop-test.js']],
  ['storage-test', ['scripts/storage-test.js']],
  ['srs-test', ['scripts/srs-test.js']],
  ['smoke-test', ['scripts/smoke-test.js']],
  ['browser-test', ['scripts/browser-test.js']],
  ['pwa-test', ['scripts/pwa-test.js']],
  ['e2e-test', ['scripts/e2e-test.js']],
];

function escapeAnnotation(text) {
  return text.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
}

const ANNOTATION_LIMIT = 4000;

const KEY_LINE_RE = /FAIL|Error|locator\.|waiting for locator|element is not|strict mode violation|Timeout \d+ms exceeded|Call log:|resolved to \d+ elements?|getByRole|getByLabel|getByText|^\s*at .*scripts\//;

function dedupeLines(lines) {
  const seen = new Map();
  for (const raw of lines) {
    const line = String(raw).slice(0, 300);
    if (!line.trim()) continue;
    seen.set(line, (seen.get(line) || 0) + 1);
  }
  return [...seen.entries()].map(([line, count]) => (count > 1 ? `${line} (x${count})` : line));
}

function failureAnnotation(name, code, lines) {
  let keyLines = dedupeLines(lines.filter((line) => KEY_LINE_RE.test(line)));
  if (keyLines.length > 40) {
    keyLines = [...keyLines.slice(0, 12), `... [${keyLines.length - 40} key lines omitted] ...`, ...keyLines.slice(-27)];
  }
  let tailLines = dedupeLines(lines.slice(-60)).slice(-8);
  const build = () => [
    `test step failed: ${name} (exit ${code})`,
    '--- key lines (FAIL/Error/locator, deduplicated) ---',
    ...(keyLines.length ? keyLines : ['(none)']),
    '--- tail (deduplicated) ---',
    ...(tailLines.length ? tailLines : ['(none)']),
  ].join('\n');
  let text = build();
  // Shed tail first, then middle key lines; never shed the header or the
  // first key lines (where the locator / FAIL line lives).
  while (escapeAnnotation(text).length > ANNOTATION_LIMIT && tailLines.length) {
    tailLines = tailLines.slice(1);
    text = build();
  }
  while (escapeAnnotation(text).length > ANNOTATION_LIMIT && keyLines.length > 6) {
    keyLines.splice(Math.floor(keyLines.length / 2), 1);
    text = build();
  }
  if (escapeAnnotation(text).length > ANNOTATION_LIMIT) {
    text = text.slice(0, ANNOTATION_LIMIT - 20) + '\n... [truncated]';
    while (escapeAnnotation(text).length > ANNOTATION_LIMIT) text = text.slice(0, -50);
  }
  return `::error::${escapeAnnotation(text)}`;
}

function runStep([name, args]) {
  return new Promise((resolve) => {
    console.log(`\n=== ${name}: node ${args.join(' ')} ===`);
    const child = spawn(process.execPath, args, { cwd: root });
    const lines = [];
    let pending = '';
    const onData = (stream) => (chunk) => {
      stream.write(chunk);
      pending += chunk.toString('utf8');
      const parts = pending.split('\n');
      pending = parts.pop();
      for (const line of parts) lines.push(line.replace(/\r$/, ''));
    };
    child.stdout.on('data', onData(process.stdout));
    child.stderr.on('data', onData(process.stderr));
    child.on('error', (error) => {
      lines.push(`failed to start: ${error.message}`);
      resolve({ name, code: 1, lines });
    });
    child.on('close', (code) => {
      if (pending) lines.push(pending.replace(/\r$/, ''));
      resolve({ name, code: code === null ? 1 : code, lines });
    });
  });
}

if (require.main === module) (async () => {
  for (const step of steps) {
    const { name, code, lines } = await runStep(step);
    if (code !== 0) {
      console.log(failureAnnotation(name, code, lines));
      process.exitCode = code;
      return;
    }
    console.log(`--- ${name} passed ---`);
  }
  console.log('\nAll test steps passed.');
})();

module.exports = { failureAnnotation };

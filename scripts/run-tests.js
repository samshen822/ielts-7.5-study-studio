'use strict';
/* v0.5.0 test runner (@Sam): run each test step sequentially with live output.
   On failure, emit ONE GitHub Actions ::error:: annotation (multi-line via
   %0A) with the step name, FAIL/Error lines and the last 15 output lines,
   so the failure tail is visible on the run page without opening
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

function failureAnnotation(name, code, lines) {
  const failLines = lines.filter((line) => /FAIL|Error/.test(line));
  const message = [
    `test step failed: ${name} (exit ${code})`,
    '--- FAIL/Error lines ---',
    ...(failLines.length ? failLines : ['(none)']),
    '--- last 15 lines ---',
    ...lines.slice(-15),
  ].join('\n');
  let text = message;
  let encoded = escapeAnnotation(text);
  while (encoded.length > ANNOTATION_LIMIT) {
    // Truncate the middle of the plain text (keeps header + FAIL lines at
    // the head and the output tail at the end), then re-check encoded size.
    const excess = encoded.length - ANNOTATION_LIMIT;
    const marker = '\n... [truncated middle] ...\n';
    const keep = Math.max(0, text.length - excess - marker.length);
    text = text.slice(0, Math.floor(keep / 2)) + marker + text.slice(text.length - Math.ceil(keep / 2));
    encoded = escapeAnnotation(text);
  }
  return `::error::${encoded}`;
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

(async () => {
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

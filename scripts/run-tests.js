'use strict';
/* v0.1.4 test runner (@Sam): run each test step sequentially with live output.
   On failure, re-emit the step's last 40 output lines as GitHub Actions
   ::error:: annotations so the failure tail is visible on the run page
   without opening (login-gated) job logs. Exits non-zero on any failure. */
const { spawn } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const steps = [
  ['syntax storage.js', ['--check', 'storage.js']],
  ['syntax app.js', ['--check', 'app.js']],
  ['storage-test', ['scripts/storage-test.js']],
  ['smoke-test', ['scripts/smoke-test.js']],
  ['browser-test', ['scripts/browser-test.js']],
  ['pwa-test', ['scripts/pwa-test.js']],
  ['e2e-test', ['scripts/e2e-test.js']],
];

function escapeAnnotation(line) {
  return line.replace(/%/g, '%25').replace(/\r/g, '%0D');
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
      console.log(`::error::${escapeAnnotation(`test step failed: ${name} (exit ${code}), last 40 lines follow`)}`);
      for (const line of lines.slice(-40)) {
        console.log(`::error::${escapeAnnotation(line)}`);
      }
      process.exitCode = code;
      return;
    }
    console.log(`--- ${name} passed ---`);
  }
  console.log('\nAll test steps passed.');
})();

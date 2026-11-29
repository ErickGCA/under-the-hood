#!/usr/bin/env node
/**
 * Validate Conventional Commit messages for hooks and CI ranges.
 *
 * Usage:
 *   node scripts/check-commit-msg.mjs <commit-msg-file>
 *   node scripts/check-commit-msg.mjs --range <base>..<head>
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const CONVENTIONAL_RE =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._/-]+\))?(!)?: .+/;

function validateSubject(subject, refLabel = '') {
  const firstLine = subject.trim().split('\n')[0].trim();
  if (!firstLine) {
    return `${refLabel}Empty commit message.`;
  }
  if (firstLine.startsWith('Merge ') || firstLine.startsWith('Revert ')) {
    return null;
  }
  if (!CONVENTIONAL_RE.test(firstLine)) {
    return (
      `${refLabel}Invalid commit message: '${firstLine}'. ` +
      'Expected Conventional Commits format: <type>(<scope>): <subject>'
    );
  }
  return null;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 2 && args[0] === '--range') {
    const revRange = args[1];
    const raw = execFileSync('git', ['log', '--format=%H%x09%s', revRange], {
      encoding: 'utf8',
    }).trim();
    if (!raw) {
      process.exit(0);
    }
    const errors = [];
    for (const line of raw.split('\n')) {
      const [sha, subject] = line.split('\t');
      const err = validateSubject(subject ?? '', `[${sha.slice(0, 7)}] `);
      if (err) errors.push(err);
    }
    if (errors.length > 0) {
      console.error(errors.join('\n'));
      process.exit(1);
    }
    process.exit(0);
  }

  if (args.length === 1) {
    const content = readFileSync(args[0], 'utf8');
    const err = validateSubject(content);
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  }

  console.error(
    'Usage: check-commit-msg.mjs <msg-file> | check-commit-msg.mjs --range <base>..<head>',
  );
  process.exit(2);
}

main();

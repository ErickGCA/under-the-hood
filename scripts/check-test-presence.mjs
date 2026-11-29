#!/usr/bin/env node
/**
 * Enforce that feat and fix commits touching src/ include test changes.
 *
 * Usage:
 *   node scripts/check-test-presence.mjs --commit-msg-file <file>
 *   node scripts/check-test-presence.mjs --range <base>..<head>
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const REQUIRED_TYPES = new Set(['feat', 'fix']);
const COMMIT_TYPE_RE = /^([a-z]+)(\([^)]+\))?(!)?:/;
const SKIP_TRAILER_RE = /^Skip-Test-Check:\s*(.+)$/im;

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function getCommitType(message) {
  const firstLine = message.trim().split('\n')[0].trim();
  const match = COMMIT_TYPE_RE.exec(firstLine);
  return match ? match[1] : null;
}

function hasSkipReason(message) {
  const envReason = (process.env.SKIP_TEST_CHECK_REASON ?? '').trim();
  if (envReason) return envReason;
  const match = SKIP_TRAILER_RE.exec(message);
  return match ? match[1].trim() : null;
}

function isProductionSource(filePath) {
  if (!filePath.startsWith('src/')) return false;
  if (!/\.(ts|tsx)$/.test(filePath)) return false;
  if (/\.test\.(ts|tsx)$/.test(filePath)) return false;
  if (filePath.endsWith('.d.ts')) return false;
  if (filePath.startsWith('src/test/')) return false;
  return true;
}

function isTestFile(filePath) {
  return /^src\/.+\.test\.(ts|tsx)$/.test(filePath);
}

function checkChangeSet(message, files, label) {
  const commitType = getCommitType(message);
  if (!commitType || !REQUIRED_TYPES.has(commitType)) {
    return null;
  }

  const srcFiles = files.filter(isProductionSource);
  if (srcFiles.length === 0) {
    return null;
  }

  const testFiles = files.filter(isTestFile);
  if (testFiles.length > 0) {
    return null;
  }

  const skipReason = hasSkipReason(message);
  if (skipReason) {
    console.error(`[check-test-presence] Skipped for ${label}: ${skipReason}`);
    return null;
  }

  return (
    `[check-test-presence] FAIL (${label}): '${commitType}' modifies production code under src/ ` +
    `(${srcFiles.join(', ')}) without adding or updating any *.test.{ts,tsx} file.\n` +
    'Add a test covering the change, or provide an explicit reason via ' +
    "'Skip-Test-Check: <reason>' in the commit message (or SKIP_TEST_CHECK_REASON env var)."
  );
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 2 && args[0] === '--commit-msg-file') {
    const message = readFileSync(args[1], 'utf8');
    const raw = git('diff', '--cached', '--name-only');
    const files = raw ? raw.split('\n').filter(Boolean) : [];
    const error = checkChangeSet(message, files, 'staged commit');
    if (error) {
      console.error(error);
      process.exit(1);
    }
    process.exit(0);
  }

  if (args.length === 2 && args[0] === '--range') {
    const revRange = args[1];
    const rawShas = git('rev-list', '--no-merges', revRange);
    const shas = rawShas ? rawShas.split('\n').filter(Boolean) : [];
    const errors = [];
    for (const sha of shas) {
      const message = git('log', '-1', '--format=%B', sha);
      const rawFiles = git('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', sha);
      const files = rawFiles ? rawFiles.split('\n').filter(Boolean) : [];
      const err = checkChangeSet(message, files, sha.slice(0, 7));
      if (err) errors.push(err);
    }
    if (errors.length > 0) {
      console.error(errors.join('\n\n'));
      process.exit(1);
    }
    process.exit(0);
  }

  console.error(
    'Usage: check-test-presence.mjs --commit-msg-file <file> | --range <base>..<head>',
  );
  process.exit(2);
}

main();

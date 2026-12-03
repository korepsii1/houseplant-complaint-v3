import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the repo directory from this file's own location, never from cwd:
// the grader runs `node /bot/main.ts` with cwd `/`, so relative paths break.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
// Output goes to an absolute directory (default /output), never ./out inside
// the repo — the grader mounts the repo read-only.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entryPath = join(botDir, 'entry.txt');
const text = readFileSync(entryPath, 'utf8');

// Self-check against the bounty gate: 1-140 chars (including trailing
// newline), one line, at most 20 words, not empty.
const chars = text.length;
const words = text.trim().split(/\s+/).filter(Boolean).length;
const lines = text.split('\n').filter((l) => l.length > 0);
if (chars < 1 || chars > 140) {
  throw new Error(`entry.txt must be 1-140 chars including newline, got ${chars}`);
}
if (words > 20) {
  throw new Error(`entry.txt must be at most 20 words, got ${words}`);
}
if (lines.length !== 1) {
  throw new Error(`entry.txt must be a single line, got ${lines.length} lines`);
}
if (text.trim().length === 0) {
  throw new Error('entry.txt must not be empty');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, 'entry.txt'));

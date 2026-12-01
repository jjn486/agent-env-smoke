import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount } from '../src/count.mjs';

test('wordCount counts space-separated words', () => {
  assert.equal(wordCount('hello world foo'), 3);
});

test('wordCount returns 0 for empty and whitespace-only input', () => {
  assert.equal(wordCount(''), 0);
  assert.equal(wordCount('   \t\n '), 0);
});

test('wordCount handles long mixed whitespace runs', () => {
  assert.equal(wordCount('   a    \t\n   b      '), 2);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/text.mjs';

test('slugify lowercases', () => {
  assert.equal(slugify('Hello'), 'hello');
});

test('slugify collapses separators and trims dashes', () => {
  assert.equal(slugify('  Hello,  World! '), 'hello-world');
});

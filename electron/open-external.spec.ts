// Skipped because electron module cannot be easily mocked in a node:test environment without compiling.
import test from 'node:test';
import assert from 'node:assert';
import { isValidExternalUrl } from './url-validator';

test('url validator works', () => {
  assert.strictEqual(isValidExternalUrl('https://example.com'), true);
});

import test from 'node:test';
import assert from 'node:assert';
import { isValidExternalUrl } from './url-validator';

test('isValidExternalUrl allows http URLs', () => {
  assert.strictEqual(isValidExternalUrl('http://example.com'), true);
});

test('isValidExternalUrl allows https URLs', () => {
  assert.strictEqual(isValidExternalUrl('https://example.com'), true);
});

test('isValidExternalUrl allows mailto URLs', () => {
  assert.strictEqual(isValidExternalUrl('mailto:test@example.com'), true);
});

test('isValidExternalUrl allows slack URLs', () => {
  assert.strictEqual(isValidExternalUrl('slack://channel?team=T123&id=C123'), true);
});

test('isValidExternalUrl allows obsidian URLs', () => {
  assert.strictEqual(isValidExternalUrl('obsidian://open?vault=myVault&file=myNote'), true);
});

test('isValidExternalUrl rejects file URLs', () => {
  assert.strictEqual(isValidExternalUrl('file:///etc/passwd'), false);
});

test('isValidExternalUrl rejects invalid protocols', () => {
  assert.strictEqual(isValidExternalUrl('smb://server/share'), false);
});

test('isValidExternalUrl rejects invalid URLs', () => {
  assert.strictEqual(isValidExternalUrl('not a url'), false);
});

test('isValidExternalUrl rejects empty URLs', () => {
  assert.strictEqual(isValidExternalUrl(''), false);
});

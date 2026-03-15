import test from 'node:test';
import assert from 'node:assert';
import { isValidExternalUrl } from './url-validator';

test('isValidExternalUrl should return true for standard and custom app protocols', () => {
  assert.strictEqual(isValidExternalUrl('http://example.com'), true);
  assert.strictEqual(isValidExternalUrl('https://example.com'), true);
  assert.strictEqual(isValidExternalUrl('mailto:test@example.com'), true);
  assert.strictEqual(isValidExternalUrl('slack://channel/123'), true);
  assert.strictEqual(isValidExternalUrl('obsidian://open?vault=myvault'), true);
});

test('isValidExternalUrl should return false for dangerous protocols', () => {
  assert.strictEqual(isValidExternalUrl('file:///path/to/file'), false);
  assert.strictEqual(isValidExternalUrl('javascript:alert("xss")'), false);
  assert.strictEqual(isValidExternalUrl('data:text/html,<html></html>'), false);
  assert.strictEqual(isValidExternalUrl('vbscript:msgbox("test")'), false);
  assert.strictEqual(isValidExternalUrl('ms-msdt:/id pcwdiagnostic'), false);
  assert.strictEqual(isValidExternalUrl('search:query=test'), false);
});

test('isValidExternalUrl should return false for invalid URLs', () => {
  assert.strictEqual(isValidExternalUrl('invalid-url'), false);
  assert.strictEqual(isValidExternalUrl(''), false);
});

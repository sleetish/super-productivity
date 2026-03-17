import test from 'node:test';
import assert from 'node:assert';
import { isSafeUrl } from './url-validator';

test('isSafeUrl blocks dangerous protocols', () => {
  assert.strictEqual(isSafeUrl('file:///etc/passwd'), false);
  assert.strictEqual(isSafeUrl('javascript:alert(1)'), false);
  assert.strictEqual(isSafeUrl('data:text/html,<html>'), false);
  assert.strictEqual(isSafeUrl('vbscript:msgbox("hello")'), false);
  assert.strictEqual(isSafeUrl('about:blank'), false);
  assert.strictEqual(isSafeUrl('chrome://settings'), false);
  assert.strictEqual(isSafeUrl('ms-msdt:/id'), false);
});

test('isSafeUrl blocks unknown/arbitrary protocols', () => {
  assert.strictEqual(isSafeUrl('smb://server/share'), false);
  assert.strictEqual(isSafeUrl('ssh://user@server'), false);
  assert.strictEqual(isSafeUrl('calculator://run'), false);
});

test('isSafeUrl allows safe protocols', () => {
  assert.strictEqual(isSafeUrl('https://example.com'), true);
  assert.strictEqual(isSafeUrl('http://localhost:4200'), true);
});

test('isSafeUrl allows standard app URI schemes', () => {
  assert.strictEqual(isSafeUrl('slack://open'), true);
  assert.strictEqual(isSafeUrl('obsidian://open?vault=myvault'), true);
  assert.strictEqual(isSafeUrl('mailto:test@example.com'), true);
});

test('isSafeUrl handles invalid URLs safely', () => {
  assert.strictEqual(isSafeUrl('not a url'), false);
});

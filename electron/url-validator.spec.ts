import test from 'node:test';
import assert from 'node:assert';
import { isValidExternalUrl } from './url-validator';

test('isValidExternalUrl', async (t) => {
  await t.test('allows valid protocols', () => {
    assert.strictEqual(isValidExternalUrl('http://example.com'), true);
    assert.strictEqual(isValidExternalUrl('https://example.com'), true);
    assert.strictEqual(isValidExternalUrl('mailto:test@example.com'), true);
    assert.strictEqual(isValidExternalUrl('slack://channel?id=123'), true);
    assert.strictEqual(isValidExternalUrl('obsidian://open?vault=test'), true);
  });

  await t.test('blocks invalid or dangerous protocols', () => {
    assert.strictEqual(isValidExternalUrl('javascript:alert(1)'), false);
    assert.strictEqual(isValidExternalUrl('file:///etc/passwd'), false);
    assert.strictEqual(
      isValidExternalUrl('data:text/html,<script>alert(1)</script>'),
      false,
    );
    assert.strictEqual(isValidExternalUrl('vbscript:msgbox("hello")'), false);
    assert.strictEqual(isValidExternalUrl('ftp://example.com/file.txt'), false);
    assert.strictEqual(isValidExternalUrl('smb://server/share'), false);
  });

  await t.test('handles case-insensitive protocols', () => {
    assert.strictEqual(isValidExternalUrl('HTTP://example.com'), true);
    assert.strictEqual(isValidExternalUrl('Https://example.com'), true);
    assert.strictEqual(isValidExternalUrl('MailTo:test@example.com'), true);
  });

  await t.test('handles invalid URLs gracefully', () => {
    assert.strictEqual(isValidExternalUrl('not a url'), false);
    assert.strictEqual(isValidExternalUrl(''), false);
    assert.strictEqual(isValidExternalUrl('://empty.protocol'), false);
  });
});

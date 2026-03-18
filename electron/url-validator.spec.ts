import * as test from 'node:test';
import * as assert from 'node:assert';
import { isValidExternalUrl } from './url-validator';

test.describe('isValidExternalUrl', () => {
  test.it('should allow http URLs', () => {
    assert.strictEqual(isValidExternalUrl('http://example.com'), true);
  });

  test.it('should allow https URLs', () => {
    assert.strictEqual(isValidExternalUrl('https://example.com'), true);
  });

  test.it('should allow mailto URLs', () => {
    assert.strictEqual(isValidExternalUrl('mailto:test@example.com'), true);
  });

  test.it('should allow slack URLs', () => {
    assert.strictEqual(isValidExternalUrl('slack://open?team=T123'), true);
  });

  test.it('should allow obsidian URLs', () => {
    assert.strictEqual(isValidExternalUrl('obsidian://open?vault=MyVault'), true);
  });

  test.it('should block file URLs', () => {
    assert.strictEqual(isValidExternalUrl('file:///etc/passwd'), false);
  });

  test.it('should block javascript URLs', () => {
    assert.strictEqual(isValidExternalUrl('javascript:alert(1)'), false);
  });

  test.it('should block arbitrary string URLs', () => {
    assert.strictEqual(isValidExternalUrl('not-a-valid-url'), false);
  });

  test.it('should block unapproved protocols', () => {
    assert.strictEqual(isValidExternalUrl('ftp://example.com'), false);
    assert.strictEqual(isValidExternalUrl('smb://server/share'), false);
    assert.strictEqual(isValidExternalUrl('data:text/html,<html>'), false);
  });
});

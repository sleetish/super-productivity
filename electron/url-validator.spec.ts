import * as assert from 'node:assert';
import { describe, it } from 'node:test';
import { isAllowedUrl } from './url-validator';

describe('isAllowedUrl', () => {
  it('should allow valid http and https URLs', () => {
    assert.strictEqual(isAllowedUrl('http://example.com'), true);
    assert.strictEqual(isAllowedUrl('https://example.com/path?query=1'), true);
  });

  it('should allow whitelisted custom protocols', () => {
    assert.strictEqual(isAllowedUrl('mailto:test@example.com'), true);
    assert.strictEqual(isAllowedUrl('slack://channel?id=123'), true);
    assert.strictEqual(isAllowedUrl('obsidian://open?vault=myVault'), true);
    assert.strictEqual(isAllowedUrl('teams://meet'), true);
    assert.strictEqual(isAllowedUrl('tel:+1234567890'), true);
  });

  it('should block potentially dangerous protocols', () => {
    assert.strictEqual(isAllowedUrl('file:///etc/passwd'), false);
    assert.strictEqual(isAllowedUrl('smb://server/share'), false);
    assert.strictEqual(isAllowedUrl('ms-msdt://test'), false);
    assert.strictEqual(isAllowedUrl('javascript:alert(1)'), false);
    assert.strictEqual(isAllowedUrl('data:text/html,<html>'), false);
    assert.strictEqual(isAllowedUrl('vbscript:msgbox("hello")'), false);
  });

  it('should block malformed URLs that fail parsing', () => {
    assert.strictEqual(isAllowedUrl('not-a-url'), false);
    assert.strictEqual(isAllowedUrl(''), false);
  });
});

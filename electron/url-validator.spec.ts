import { describe, it, expect } from 'vitest';
import { isValidExternalUrl } from './url-validator';

describe('isValidExternalUrl', () => {
  it('should allow http', () => {
    expect(isValidExternalUrl('http://example.com')).toBe(true);
  });

  it('should allow https', () => {
    expect(isValidExternalUrl('https://example.com')).toBe(true);
  });

  it('should allow mailto', () => {
    expect(isValidExternalUrl('mailto:test@example.com')).toBe(true);
  });

  it('should reject file protocol', () => {
    expect(isValidExternalUrl('file:///etc/passwd')).toBe(false);
  });

  it('should reject malicious ms-msdt protocol', () => {
    expect(
      isValidExternalUrl(
        'ms-msdt:/id%20PCWDiagnostic%20/skip%20force%20/param%20"IT_RebrowseForFile=?%20IT_LaunchMethod=ContextMenu%20IT_BrowseForFile=/../../$(calc)/.exe"',
      ),
    ).toBe(false);
  });

  it('should reject invalid URLs', () => {
    expect(isValidExternalUrl('not a url')).toBe(false);
  });
});

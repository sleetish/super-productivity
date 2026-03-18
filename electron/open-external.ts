import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

/**
 * Open an external URL securely.
 * To prevent security vulnerabilities (like RCE or arbitrary file access via file:// or javascript://),
 * all external URLs must be validated against a strict protocol allowlist.
 */
export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (error) {
      console.error('Failed to open external URL:', error);
    }
  } else {
    console.error(
      'Security Violation: Blocked attempt to open an insecure external URL:',
      url,
    );
  }
};

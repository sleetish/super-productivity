import { shell } from 'electron';
import { isValidUrl } from './url-validator';

/**
 * Safely opens external URLs by validating them against a strict allowlist of protocols.
 * This prevents RCE and arbitrary command execution via OS protocol handlers.
 */
export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (err) {
      console.error(`Failed to open external URL: ${url}`, err);
    }
  } else {
    console.error(`Blocked attempt to open external URL with forbidden protocol: ${url}`);
  }
};

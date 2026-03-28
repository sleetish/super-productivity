import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

/**
 * Safely opens an external URL using Electron's `shell.openExternal`.
 * Validates the URL against a strict allowlist of protocols first
 * to mitigate arbitrary protocol handler injection.
 *
 * Also correctly handles `shell.openExternal` as an asynchronous promise.
 *
 * @param url The external URL to open.
 */
export const openExternalUrl = (url: string): void => {
  if (isValidExternalUrl(url)) {
    shell.openExternal(url).catch((err) => {
      console.error('Failed to open external URL:', err);
    });
  } else {
    console.error('Blocked attempt to open invalid/unauthorized external URL:', url);
  }
};

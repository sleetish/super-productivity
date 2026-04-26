import { shell } from 'electron';
import { isValidUrlProtocol } from './url-validator';

/**
 * Safely opens external URLs by validating the protocol first.
 * This prevents arbitrary command execution vulnerabilities (e.g. via file: or custom OS protocols).
 * @param url The URL to open
 */
export const openExternalUrl = (url: string): void => {
  if (isValidUrlProtocol(url)) {
    shell.openExternal(url).catch((err) => {
      console.error('Failed to open URL:', url, err);
    });
  } else {
    console.warn('Blocked opening potentially unsafe URL:', url);
  }
};

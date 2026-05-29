import { shell } from 'electron';
import { log, error } from 'electron-log/main';
import { isValidUrl } from './url-validator';

export const openExternalUrl = async (urlStr: string): Promise<void> => {
  if (isValidUrl(urlStr)) {
    try {
      await shell.openExternal(urlStr);
    } catch (e) {
      error(`Failed to open external URL: ${urlStr}`, e);
    }
  } else {
    error(`Prevented opening external URL with disallowed protocol: ${urlStr}`);
  }
};

import { shell } from 'electron';
import { log, error } from 'electron-log/main';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      error(`Failed to open external url: ${url}`, e);
    }
  } else {
    log(`Blocked attempt to open external url with insecure protocol: ${url}`);
  }
};

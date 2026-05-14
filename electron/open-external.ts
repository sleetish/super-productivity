import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';
import { error } from 'electron-log/main';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      error(`Failed to open external url: ${url}`, e);
    }
  } else {
    error(`Blocked opening untrusted external url: ${url}`);
  }
};

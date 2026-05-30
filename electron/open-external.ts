import { shell } from 'electron';
import { error } from 'electron-log/main';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<boolean> => {
  if (!isValidExternalUrl(url)) {
    error(`Blocked attempt to open invalid/unauthorized external URL: ${url}`);
    return false;
  }

  try {
    // shell.openExternal is async in modern electron and returns a promise
    await shell.openExternal(url);
    return true;
  } catch (err) {
    error(`Failed to open external URL ${url}:`, err);
    return false;
  }
};

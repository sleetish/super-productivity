import { shell } from 'electron';
import { error } from 'electron-log/main';
import { isAllowedUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<boolean> => {
  if (isAllowedUrl(url)) {
    try {
      await shell.openExternal(url);
      return true;
    } catch (e) {
      error(`Failed to open external URL: ${url}`, e);
      return false;
    }
  } else {
    error(`Security Error: Blocked attempt to open forbidden URL protocol: ${url}`);
    return false;
  }
};

import { shell } from 'electron';
import { isSafeUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isSafeUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error(`Failed to open external URL: ${url}`, e);
    }
  } else {
    console.error(`Attempted to open unsafe external URL: ${url}`);
  }
};

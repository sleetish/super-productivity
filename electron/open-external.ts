import { shell } from 'electron';
import { isSafeUrl } from './url-validator';

export const openExternalUrl = async (urlStr: string): Promise<void> => {
  if (isSafeUrl(urlStr)) {
    try {
      await shell.openExternal(urlStr);
    } catch (e) {
      console.error('Failed to open external url:', e);
    }
  } else {
    console.error(`Blocked attempt to open unsafe URL: ${urlStr}`);
  }
};

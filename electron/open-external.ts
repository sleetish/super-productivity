import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error('Failed to open external url', e);
    }
  } else {
    console.error(`Invalid external url: ${url}`);
  }
};

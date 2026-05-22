import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error('Error opening external URL:', e);
    }
  } else {
    console.warn(`Blocked opening disallowed URL: ${url}`);
  }
};

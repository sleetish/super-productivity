import { shell } from 'electron';
import { isValidUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error('Failed to open external URL:', e);
    }
  } else {
    console.error('Blocked attempt to open external URL with disallowed protocol:', url);
  }
};

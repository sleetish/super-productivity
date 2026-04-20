import { shell } from 'electron';
import { isAllowedUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isAllowedUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error('Failed to open external url', e);
    }
  } else {
    console.error('Blocked opening external URL with disallowed protocol:', url);
  }
};

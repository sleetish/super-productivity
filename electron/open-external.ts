import { shell } from 'electron';
import { isAllowedUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isAllowedUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (err) {
      console.error('Failed to open external url:', err);
    }
  } else {
    console.error('Blocked attempting to open potentially insecure external url:', url);
  }
};

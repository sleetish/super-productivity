import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      console.error(`Failed to open URL ${url}:`, e);
    }
  } else {
    console.error(`Blocked attempt to open invalid external URL: ${url}`);
  }
};

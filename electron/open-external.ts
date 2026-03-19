import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (!isValidExternalUrl(url)) {
    console.error(`Blocked attempt to open invalid or restricted URL: ${url}`);
    return;
  }

  try {
    await shell.openExternal(url);
  } catch (err) {
    console.error(`Failed to open URL ${url}:`, err);
  }
};

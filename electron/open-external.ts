import { shell } from 'electron';
import { isSafeUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (!isSafeUrl(url)) {
    console.error(`Blocked attempt to open unsafe URL: ${url}`);
    return;
  }

  try {
    await shell.openExternal(url);
  } catch (error) {
    console.error(`Failed to open external URL ${url}:`, error);
  }
};

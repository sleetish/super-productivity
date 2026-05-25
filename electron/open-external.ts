import { shell } from 'electron';
import { error } from 'electron-log/main';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (!isValidExternalUrl(url)) {
    error(`Attempted to open insecure or invalid URL: ${url}`);
    return;
  }

  try {
    const urlObj = new URL(url);
    urlObj.pathname = urlObj.pathname.replace(/\/\/+/g, '/');
    const wellFormedUrl = urlObj.toString();
    await shell.openExternal(wellFormedUrl);
  } catch (e) {
    error('Failed to open external URL:', e);
  }
};

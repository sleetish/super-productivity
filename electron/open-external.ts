import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = (url: string): void => {
  if (isValidExternalUrl(url)) {
    shell.openExternal(url).catch((err) => {
      console.error(`Failed to open external URL ${url}:`, err);
    });
  } else {
    console.error(`Blocked attempt to open insecure or invalid URL: ${url}`);
  }
};

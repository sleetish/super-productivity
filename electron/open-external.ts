import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = (url: string): void => {
  if (isValidExternalUrl(url)) {
    shell.openExternal(url).catch((e) => {
      console.error(`Error opening external URL ${url}:`, e);
    });
  } else {
    console.error(`Blocked attempt to open invalid/unsupported URL: ${url}`);
  }
};

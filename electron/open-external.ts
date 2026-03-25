import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = (url: string): boolean => {
  if (isValidExternalUrl(url)) {
    shell.openExternal(url);
    return true;
  } else {
    console.error(`Blocked attempt to open invalid external URL: ${url}`);
    return false;
  }
};

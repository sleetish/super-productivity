import { shell } from 'electron';
import { isUrlValid } from './url-validator';

export const openExternalUrl = (url: string): boolean => {
  if (isUrlValid(url)) {
    shell.openExternal(url).catch((e) => {
      console.error('Failed to open external url', e);
    });
    return true;
  }
  console.error('Refused to open dangerous URL:', url);
  return false;
};

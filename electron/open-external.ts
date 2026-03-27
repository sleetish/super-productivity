import { shell } from 'electron';
import { isAllowedUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isAllowedUrl(url)) {
    await shell.openExternal(url);
  } else {
    console.error(`Blocked attempt to open unapproved external URL: ${url}`);
  }
};

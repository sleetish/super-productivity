import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      const urlObj = new URL(url);
      // needed for mac; especially for jira urls we might have a host like this www.host.de//
      urlObj.pathname = urlObj.pathname.replace(/\/\/+/g, '/');
      const wellFormedUrl = urlObj.toString();
      await shell.openExternal(wellFormedUrl);
    } catch (e) {
      console.error('Failed to open external url:', e);
    }
  } else {
    console.error('Blocked attempt to open invalid external URL protocol:', url);
  }
};

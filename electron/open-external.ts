import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';

// 🛡️ Sentinel: Safe wrapper around shell.openExternal that strictly enforces
// our allowed URL protocols. Direct usage of shell.openExternal with user input
// is a critical security risk as it can open arbitrary files or launch arbitrary
// executables via OS-specific protocol handlers.
export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (error) {
      console.error(`Failed to open external URL: ${url}`, error);
    }
  } else {
    console.error(
      `🛡️ Blocked attempt to open URL with forbidden protocol: ${url}. ` +
        `Only explicit protocols (e.g., http:, https:) are allowed.`,
    );
  }
};

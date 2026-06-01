import { shell } from 'electron';
import { isValidExternalUrl } from './url-validator';
import log from 'electron-log/main';

export const openExternalUrl = async (url: string): Promise<void> => {
  if (isValidExternalUrl(url)) {
    try {
      await shell.openExternal(url);
    } catch (e) {
      log.error('Failed to open external url:', e);
    }
  } else {
    // SECURITY: Block potentially dangerous OS-level protocols (e.g., file://, smb://)
    // to prevent Remote Code Execution (RCE) via `shell.openExternal`.
    log.warn('Blocked attempt to open potentially insecure external url:', url);
  }
};

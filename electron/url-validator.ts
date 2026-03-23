export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const allowlist = ['http:', 'https:', 'mailto:', 'slack:', 'obsidian:'];
    return allowlist.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

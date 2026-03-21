export const isAllowedUrl = (urlStr: string): boolean => {
  try {
    const urlObj = new URL(urlStr);
    const allowlist = ['http:', 'https:', 'mailto:', 'slack:', 'obsidian:'];
    return allowlist.includes(urlObj.protocol);
  } catch (e) {
    return false;
  }
};

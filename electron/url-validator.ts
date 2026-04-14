export const isAllowedUrl = (urlStr: string): boolean => {
  try {
    const url = new URL(urlStr);
    const allowedProtocols = [
      'http:',
      'https:',
      'mailto:',
      'slack:',
      'obsidian:',
      'teams:',
      'tel:',
      'calshow:',
    ];
    return allowedProtocols.includes(url.protocol);
  } catch {
    return false;
  }
};

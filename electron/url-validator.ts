export const isAllowedUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const allowedProtocols = [
      'http:',
      'https:',
      'mailto:',
      'slack:',
      'obsidian:',
      'teams:',
      'tel:',
    ];
    return allowedProtocols.includes(parsedUrl.protocol);
  } catch (e) {
    // If URL parsing fails, it's not a valid URL, so reject it
    return false;
  }
};

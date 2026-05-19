export const isAllowedUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const allowlist = [
      'http:',
      'https:',
      'mailto:',
      'slack:',
      'obsidian:',
      'teams:',
      'tel:',
      'calshow:',
    ];
    return allowlist.includes(parsedUrl.protocol);
  } catch (error) {
    // If URL parsing fails, it's not a valid URL, block it by default
    return false;
  }
};

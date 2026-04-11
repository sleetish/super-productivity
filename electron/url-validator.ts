export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const allowList = [
      'http:',
      'https:',
      'mailto:',
      'slack:',
      'obsidian:',
      'teams:',
      'tel:',
      'calshow:',
    ];
    return allowList.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

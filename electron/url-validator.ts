export const isValidExternalUrl = (urlToValidate: string): boolean => {
  try {
    const url = new URL(urlToValidate);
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
    return allowlist.includes(url.protocol);
  } catch {
    return false;
  }
};

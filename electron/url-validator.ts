const ALLOWED_PROTOCOLS = [
  'http:',
  'https:',
  'mailto:',
  'slack:',
  'obsidian:',
  'teams:',
  'tel:',
  'calshow:',
];

export const isValidExternalUrl = (urlStr: string): boolean => {
  try {
    const urlObj = new URL(urlStr);
    return ALLOWED_PROTOCOLS.includes(urlObj.protocol);
  } catch (e) {
    return false;
  }
};

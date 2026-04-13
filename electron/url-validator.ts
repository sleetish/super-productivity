export const ALLOWED_PROTOCOLS = [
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
    const url = new URL(urlStr);
    return ALLOWED_PROTOCOLS.includes(url.protocol.toLowerCase());
  } catch (err) {
    return false;
  }
};

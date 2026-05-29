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

export const isValidUrl = (urlStr: string): boolean => {
  try {
    const parsedUrl = new URL(urlStr);
    return ALLOWED_PROTOCOLS.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

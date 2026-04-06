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

export const isSafeUrl = (urlStr: string): boolean => {
  try {
    const parsedUrl = new URL(urlStr);
    return ALLOWED_PROTOCOLS.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

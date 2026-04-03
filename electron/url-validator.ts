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

export const isSafeUrl = (urlStr: string): boolean => {
  try {
    const url = new URL(urlStr);
    return ALLOWED_PROTOCOLS.includes(url.protocol);
  } catch (e) {
    // If URL parsing fails, it's not a valid/safe URL
    return false;
  }
};

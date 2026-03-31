const ALLOWED_PROTOCOLS = [
  'http:',
  'https:',
  'mailto:',
  'slack:',
  'obsidian:',
  'teams:',
  'tel:',
];

export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    return ALLOWED_PROTOCOLS.includes(parsedUrl.protocol.toLowerCase());
  } catch (e) {
    return false;
  }
};

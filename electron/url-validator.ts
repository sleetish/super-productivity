export const ALLOWED_URL_PROTOCOLS = [
  'http:',
  'https:',
  'mailto:',
  'slack:',
  'obsidian:',
  'teams:',
  'tel:',
  'calshow:',
];

export const isValidUrlProtocol = (urlString: string): boolean => {
  try {
    const parsedUrl = new URL(urlString);
    return ALLOWED_URL_PROTOCOLS.includes(parsedUrl.protocol);
  } catch (e) {
    // Invalid URL format
    return false;
  }
};

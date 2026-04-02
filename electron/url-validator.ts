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

export const isValidUrl = (urlString: string): boolean => {
  try {
    const url = new URL(urlString);
    return ALLOWED_PROTOCOLS.includes(url.protocol.toLowerCase());
  } catch (err) {
    // Invalid URL format
    return false;
  }
};

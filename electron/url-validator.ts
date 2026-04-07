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

export const isAllowedUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    return ALLOWED_PROTOCOLS.includes(parsedUrl.protocol);
  } catch (error) {
    // If URL parsing fails, it's not a valid/safe URL
    return false;
  }
};

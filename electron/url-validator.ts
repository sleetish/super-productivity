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
    if (!ALLOWED_PROTOCOLS.includes(parsedUrl.protocol)) {
      console.error(`Blocked external URL with invalid protocol: ${parsedUrl.protocol}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error(`Blocked invalid external URL: ${url}`);
    return false;
  }
};

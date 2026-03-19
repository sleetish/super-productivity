export const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:', 'slack:', 'obsidian:'];

export const isValidExternalUrl = (urlString: string): boolean => {
  try {
    const url = new URL(urlString);
    return ALLOWED_PROTOCOLS.includes(url.protocol.toLowerCase());
  } catch (err) {
    return false;
  }
};

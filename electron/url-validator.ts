// Strictly allowed protocols for opening external links.
// Using an allowlist is essential because denylists are inherently insecure
// for shell.openExternal due to arbitrary OS protocol handlers.
const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'slack:', 'obsidian:']);

export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    return ALLOWED_PROTOCOLS.has(parsedUrl.protocol);
  } catch (err) {
    // If URL parsing fails, it's not a valid URL
    return false;
  }
};

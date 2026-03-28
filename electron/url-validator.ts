// electron/url-validator.ts

const ALLOWED_PROTOCOLS = new Set([
  'http:',
  'https:',
  'mailto:',
  'slack:',
  'obsidian:',
  'teams:',
  'tel:',
]);

/**
 * Validates a given URL against a strict allowlist of protocols.
 * This is crucial to prevent arbitrary protocol handler vulnerabilities
 * (e.g. `file://`, `javascript:`, or OS-level custom protocols)
 * when using shell.openExternal.
 *
 * @param url The URL string to validate.
 * @returns true if the protocol is in the allowlist, false otherwise.
 */
export const isValidExternalUrl = (url: string): boolean => {
  try {
    // Always use the built-in URL class to parse the URL and extract the protocol.
    // This protects against bypasses where an invalid URL might be manually parsed incorrectly.
    const parsedUrl = new URL(url);
    return ALLOWED_PROTOCOLS.has(parsedUrl.protocol.toLowerCase());
  } catch (e) {
    // If the URL constructor throws, it's an invalid URL format.
    return false;
  }
};

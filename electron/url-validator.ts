// 🛡️ Sentinel: Validate URLs against an explicit allowlist to prevent arbitrary code execution
// and other vulnerabilities via arbitrary protocol handlers (e.g., file://, javascript:, smb://).
export const ALLOWED_EXTERNAL_PROTOCOLS = new Set([
  'http:',
  'https:',
  'mailto:',
  'slack:',
  'obsidian:',
  'teams:',
  'tel:',
  'calshow:', // Apple Calendar
]);

export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    // Explicitly check if the protocol is in our allowlist
    return ALLOWED_EXTERNAL_PROTOCOLS.has(parsedUrl.protocol.toLowerCase());
  } catch (error) {
    // If the URL cannot be parsed, it's invalid
    return false;
  }
};

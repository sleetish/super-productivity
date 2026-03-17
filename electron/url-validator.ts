export const isSafeUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const protocol = parsedUrl.protocol.toLowerCase();

    // Strict allowlist approach for safe protocols
    if (['http:', 'https:', 'mailto:', 'slack:', 'obsidian:'].includes(protocol)) {
      return true;
    }

    console.error(`Blocked attempt to open unsupported URL protocol: ${protocol}`);
    return false;
  } catch (e) {
    // If URL parsing fails, it's not a valid URL and shouldn't be opened
    console.error(`Blocked attempt to open invalid URL: ${url}`);
    return false;
  }
};

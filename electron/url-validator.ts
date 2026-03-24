export const isUrlValid = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const validProtocols = ['http:', 'https:', 'mailto:', 'slack:', 'obsidian:'];
    return validProtocols.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

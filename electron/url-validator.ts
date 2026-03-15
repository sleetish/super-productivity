export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const dangerousProtocols = ['file:', 'javascript:', 'data:', 'vbscript:', 'ms-msdt:', 'search:'];
    return !dangerousProtocols.includes(parsedUrl.protocol.toLowerCase());
  } catch (error) {
    return false;
  }
};

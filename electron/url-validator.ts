export const isValidExternalUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    const validProtocols = [
      'http:',
      'https:',
      'mailto:',
      'slack:',
      'obsidian:',
      'ts3server:',
      'skype:',
      'callto:',
      'sip:',
      'teams:',
      'tel:',
    ];
    return validProtocols.includes(parsedUrl.protocol);
  } catch (e) {
    return false;
  }
};

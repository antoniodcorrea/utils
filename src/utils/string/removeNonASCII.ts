export const removeNonASCII = (str: string): string => str?.replace(/[^\x20-\x7E]/g, '');

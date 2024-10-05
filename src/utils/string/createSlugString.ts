export const createSlugString = (string: string): string => {
  if (!string) {
    return null;
  }

  return string
    .replace(/\s+/g, '-') // Replace spaces with dashes
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove non-ASCII characters
    .replace(/[^a-zA-Z0-9-\s]/g, '') // Remove all characters that are not letters, numbers or dashes
    .replace(/-{2,}/g, '-') // Remove double dashes
    .replace(/-$/, '') // Remove trailing dash
    .replace(/^-/, '') // Remove leading dash
    .toLowerCase();
};

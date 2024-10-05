export const createSlugString = (string: string): string => {
  if (!string) {
    return null;
  }

  return string
    .replaceAll(' ', '-')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
};

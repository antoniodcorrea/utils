export const createSlugString = (string: string): string => {
  console.log('string: ', string);

  return string
    .replaceAll(' ', '-')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
};

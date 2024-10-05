export const getIdFromSlug = (string: string): string => {
  console.log('string: ', string);

  const match = string.match(/-(\d+)$/);

  return match[1];
};

export const getIdFromSlug = (string: string): string => {
  const match = string.match(/-(\d+)$/);

  const result = match && match[1];
  return result;
};

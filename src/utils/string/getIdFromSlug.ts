export const getIdFromSlug = (string: string): string => {
  if (!string) {
    return null;
  }

  const match = string.match(/-?(\d+)$/);

  const result = match && match[1];
  return result;
};

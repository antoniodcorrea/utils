export const omit = (
  originalObject: Record<string, unknown> = {},
  keysToOmit: string[] = []
): Record<string, unknown> => {
  const keysToRemove = new Set(keysToOmit.flat()); // flatten the props, and convert to a Set

  return Object.fromEntries( // convert the entries back to object
    Object.entries(originalObject) // convert the object to entries
      .filter(([k]) => !keysToRemove.has(k)) // remove entries with keys that exist in the Set
  );
};

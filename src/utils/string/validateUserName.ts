export const validateUserName = (userName: string): boolean => {
  const regexNoWhiteSpaces = /^\s*\S+\s*$/;
  const stringHasNoWhiteSpaces = regexNoWhiteSpaces.test(userName);

  const regexAlphanumeric = /^[a-zA-Z0-9_]*$/;
  const stringIsAlphanumeric = regexAlphanumeric.test(userName);

  const regexStringStartsWithCharacter = /^[a-z]/;
  const stringStartsWithCharacter = regexStringStartsWithCharacter.test(userName);

  const regexNumberCaractersInRange = /^[a-zA-Z0-9_]{5,12}$/;
  const stringIsInRangeNumberCaracters = regexNumberCaractersInRange.test(userName);

  return stringHasNoWhiteSpaces && stringIsAlphanumeric && stringStartsWithCharacter && stringIsInRangeNumberCaracters;
};

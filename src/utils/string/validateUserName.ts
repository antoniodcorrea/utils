export const validateUserName = (userName: string): boolean => {
  const regexNoWhiteSpaces = /^\s*\S+\s*$/;
  const stringHasNoWhiteSpaces = regexNoWhiteSpaces.test(userName);

  const regexAlphanumeric = /^[a-zA-Z0-9_]*$/;
  const stringIsAlphanumeric = regexAlphanumeric.test(userName);

  const regexStringStartsWithANumber = /^\d/;
  const stringStartsWithANumber = regexStringStartsWithANumber.test(userName);

  const regexNumberCaractersInRange = /^[a-zA-Z0-9_]{5,12}$/;
  const stringIsInRangeNumberCaracters = regexNumberCaractersInRange.test(userName);

  const is_valid =
    stringHasNoWhiteSpaces && stringIsAlphanumeric && !stringStartsWithANumber && stringIsInRangeNumberCaracters;

  return is_valid;
};

export const validateUserName = (userName: string): boolean => {
  const regexNoWhiteSpaces = /^\s*\S+\s*$/;
  const regexAlphanumeric = /^[a-zA-Z0-9_]*$/;
  const regexStringStartsWithANumber = /^\d/;
  const stringHasNoWhiteSpaces = regexNoWhiteSpaces.test(userName);
  const stringIsAlphanumeric = regexAlphanumeric.test(userName);
  const stringStartsWithANumber = regexStringStartsWithANumber.test(userName);
  const is_valid = stringHasNoWhiteSpaces && stringIsAlphanumeric && !stringStartsWithANumber;

  return is_valid;
};

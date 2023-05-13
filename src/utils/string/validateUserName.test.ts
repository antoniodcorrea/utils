import { validateUserName } from './validateUserName';

describe('validateUserName', () => {
  test('it should identify correct user name', () => {
    expect(validateUserName('user')).toBe(true);
  });
  test('it should identify wrong user name with whitespaces', () => {
    expect(validateUserName('user name')).toBe(false);
  });
  test('it should identify wrong user name with special characters', () => {
    expect(validateUserName('user^')).toBe(false);
  });
  test('it should identify wrong user name with numbers at the beginning', () => {
    expect(validateUserName('1user')).toBe(false);
  });
});

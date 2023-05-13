import { validateUserName } from './validateUserName';

describe('validateUserName', () => {
  test('it should identify correct user name', () => {
    expect(validateUserName('user_name')).toBe(true);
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
  test('it should identify wrong user name with numbers at the beginning', () => {
    expect(validateUserName('_user')).toBe(false);
  });
  test('it should identify wrong user name with few characters', () => {
    expect(validateUserName('u')).toBe(false);
  });
  test('it should identify wrong user name with few characters', () => {
    expect(validateUserName('u234')).toBe(false);
  });
  test('it should identify wrong user name with few characters', () => {
    expect(validateUserName('u234567890123')).toBe(false);
  });
  test('it should identify corrent user name', () => {
    expect(validateUserName('u2345678901')).toBe(true);
  });
});

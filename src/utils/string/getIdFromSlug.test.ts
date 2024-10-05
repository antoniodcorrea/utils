import { getIdFromSlug } from './getIdFromSlug';

describe('getIdFromSlug', () => {
  test('it should correctly retrieve the id from any string', () => {
    const originalString = 'abc-def-123';
    const id = getIdFromSlug(originalString);

    expect(id).toBe('123');
  });

  test('it should correctly retrieve the id from any string', () => {
    const originalString = 'ábc dñf-123';
    const id = getIdFromSlug(originalString);

    expect(id).toBe('123');
  });

  test('it should correctly retrieve null if there is no id', () => {
    const originalString = 'no-id';
    const id = getIdFromSlug(originalString);

    expect(id).toBe(null);
  });

  test('it should correctly retrieve the id if the string is just a number', () => {
    const originalString = '123';
    const id = getIdFromSlug(originalString);

    expect(id).toBe('123');
  });
});

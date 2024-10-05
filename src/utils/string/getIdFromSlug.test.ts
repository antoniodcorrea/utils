import { getIdFromSlug } from './getIdFromSlug';

describe('getIdFromSlug', () => {
  test('it should correctly retrieve the id from any string', () => {
    const originalString = 'abc-def-1';
    const id = getIdFromSlug(originalString);

    expect(id).toBe('1');
  });
  test('it should correctly retrieve the id from any string', () => {
    const originalString = 'ábc dñf-1';
    const id = getIdFromSlug(originalString);

    expect(id).toBe('1');
  });
  test('it should correctly retrieve null if there is no id', () => {
    const originalString = 'no-id';
    const id = getIdFromSlug(originalString);

    expect(id).toBe(null);
  });
});

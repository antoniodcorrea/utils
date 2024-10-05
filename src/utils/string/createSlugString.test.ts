import { createSlugString } from './createSlugString';

describe('createSlugString', () => {
  test('it transform any string with special characters into the closest ASCII', () => {
    const originalString = 'Esto es un título with an ñ';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('esto-es-un-titulo-with-an-n');
  });
});

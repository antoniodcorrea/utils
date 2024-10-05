import { createSlugString } from './createSlugString';

describe('createSlugString', () => {
  test('Creates slug from string transforming charachters to their closest ASCII', () => {
    const originalString = 'Esto es un título with an ñ';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('esto-es-un-titulo-with-an-n');
  });

  test('Creates slug from string removing characters that are neither letters nor numbers', () => {
    const originalString = 'Esto es un título with an ñ (I)';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('esto-es-un-titulo-with-an-n-i');
  });

  test('Creates slug from string removing correctly', () => {
    const originalString = 'Esto es un título with an ñ (I) -34';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('esto-es-un-titulo-with-an-n-i-34');
  });

  test('Creates slug from string removing correctly', () => {
    const originalString = 'Esto es un título with  98 an ñ (I) -34';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('esto-es-un-titulo-with-98-an-n-i-34');
  });

  test('Creates slug from string removing correctly', () => {
    const originalString = 'Conversión de tipos entre Rust y Pald 80 )&&23 () ostgreSQL =-';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('conversion-de-tipos-entre-rust-y-pald-80-23-ostgresql');
  });

  test('Creates slug from string removing correctly', () => {
    const originalString = '-Conversión de tipos entre Rust y Pald 80 )&&23 () ostgreSQL =-';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('conversion-de-tipos-entre-rust-y-pald-80-23-ostgresql');
  });

  test('Creates slug from string removing correctly', () => {
    const originalString = '-Conversión de tipos   entre Rust y Pa---ld 80 )))*/"`|&&23 () ostgreSQL =-';
    const transformedString = createSlugString(originalString);

    expect(transformedString).toBe('conversion-de-tipos-entre-rust-y-pa-ld-80-23-ostgresql');
  });
});

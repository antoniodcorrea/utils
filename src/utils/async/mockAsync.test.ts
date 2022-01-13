import { mockAsync } from './mockAsync';

describe('mockAsync', () => {
  test('it should succeed', async () => {
    const result = await mockAsync();

    expect(result?.success).toEqual(true);
  });

  test('it should return data', async () => {
    const result = await mockAsync({
      data: {
        nestedKey: 'Nested data',
      },
    });

    expect(result?.data?.nestedKey).toEqual('Nested data');
  });

  test('it should throw if we ask for it', async () => {
    try {
      await mockAsync({ success: false });
    } catch (error) {
      await expect(error).toThrowError('Error');
    }
  });
});

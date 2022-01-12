import { mockApiCall } from './mockApiCall';

describe('mockApiCall', () => {
  test('it should succeed', async () => {
    const result = await mockApiCall();

    expect(result?.success).toEqual(true);
  });

  test('it should return data', async () => {
    const result = await mockApiCall({
      data: {
        nestedKey: 'Nested data',
      },
    });

    expect(result?.data?.nestedKey).toEqual('Nested data');
  });

  test('it should throw if we ask for it', async () => {
    const action = async () => {
      return await mockApiCall({ success: false });
    };

    await expect(action()).rejects.toThrow();
  });
});

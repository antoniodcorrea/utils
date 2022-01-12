type Options<T> = {
  success?: boolean;
  timeout?: number;
  data?: T;
};

export const mockApiCall = async <T>({ success = true, timeout = 20, data }: Options<T> = {}): Promise<{
  success: boolean;
  data: T;
}> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success)
        resolve({
          success: true,
          data: data,
        });

      reject(new Error('some error'));
    }, timeout);
  });
};

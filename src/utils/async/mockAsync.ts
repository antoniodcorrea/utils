type MockAsync = <T>(options?: {
  success?: boolean;
  timeout?: number;
  data?: T;
}) => Promise<{ success: boolean; data: T }>;

export const mockAsync: MockAsync = ({ success = true, timeout = 20, data } = {}) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        success: true,
        data,
      });

      reject(new Error('Error'));
    }, timeout);
  });
};

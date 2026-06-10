export const mockFetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 200,
        data: { id: 1, name: 'Sample User', email: 'user@example.com' },
      });
    }, 1000);
  });
};

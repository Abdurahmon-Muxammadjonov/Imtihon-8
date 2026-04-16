const BASE_URL = 'https://dummyjson.com';

const api = {
  get: async (path, options = {}) => {
    const params = options.params
      ? '?' + new URLSearchParams(options.params).toString()
      : '';
    const response = await fetch(`${BASE_URL}${path}${params}`);
    const data = await response.json();
    return { data };
  },
};

export default api;

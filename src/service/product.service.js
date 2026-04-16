import api from '../config/axios.config';

const fetchProductsResponse = async (limit = 1200) => {
  const response = await api.get('/products', { params: { limit } });
  return response.data;
};

export const getProducts = async () => {
  return fetchProductsResponse();
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getDailyProducts = async (limit = 20) => {
  const data = await fetchProductsResponse(limit);
  return data?.products || [];
};

export const getStandoutDishes = async (limit = 12) => {
  const data = await fetchProductsResponse(limit);
  return data?.products || [];
};

export const getDealsOfTheDay = async (limit = 4) => {
  const data = await fetchProductsResponse(limit);
  return data?.products || [];
};

export const getPopularFoodCategories = async (limit = 5) => {
  const data = await fetchProductsResponse();
  const products = data?.products || [];

  const grouped = new Map();

  products.forEach((product) => {
    const key = product.category || 'Food';

    if (!grouped.has(key)) {
      grouped.set(key, {
        id: key,
        title: key
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' '),
        image: product.thumbnail,
        count: 0,
      });
    }

    grouped.get(key).count += 1;
  });

  return [...grouped.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((item) => ({ ...item, subtitle: `(${item.count} items)` }));
};

export const getRelatedProducts = async (productId, category, limit = 4) => {
  const data = await fetchProductsResponse();
  const products = data?.products || [];

  const sameCategory = products.filter(
    (product) => product.id !== productId && product.category === category,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const relatedIds = new Set(sameCategory.map((product) => product.id));
  const fallbackProducts = products.filter(
    (product) => product.id !== productId && !relatedIds.has(product.id),
  );
  return [...sameCategory, ...fallbackProducts].slice(0, limit);
};

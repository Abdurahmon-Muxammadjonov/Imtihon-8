export const getProductDetailPath = (productId) => `/products/${productId}`

export const formatCategoryLabel = (value = 'Food') => {
  return value
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const getOldPrice = (price = 0, discountPercentage = 0) => {
  const amount = Number(price || 0)
  const discount = Number(discountPercentage || 0)

  if (!discount || discount >= 100) {
    return amount.toFixed(2)
  }

  return (amount / (1 - discount / 100)).toFixed(2)
}

export const getProductImages = (product) => {
  return [...new Set([...(product?.images || []), product?.thumbnail].filter(Boolean))]
}

export const getSoldProgress = (discountPercentage = 0, total = 120) => {
  const safeTotal = Math.max(1, total)
  const sold = Math.min(
    Math.floor((1 - Number(discountPercentage || 0) / 100) * safeTotal),
    safeTotal - 1,
  )

  return {
    sold,
    total: safeTotal,
    percent: Math.round((sold / safeTotal) * 100),
  }
}
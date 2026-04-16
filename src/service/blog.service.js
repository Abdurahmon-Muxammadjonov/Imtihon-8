import api from '../config/axios.config'

const formatAuthorName = (user) => {
  if (!user) {
    return 'Foodzy Admin'
  }

  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'Foodzy Admin'
}

const formatDate = (seed) => {
  const baseDate = new Date('2024-01-01T00:00:00Z')
  baseDate.setDate(baseDate.getDate() + seed * 9)

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(baseDate)
}

const getReactionCount = (reactions) => {
  if (typeof reactions === 'number') {
    return reactions
  }

  if (!reactions || typeof reactions !== 'object') {
    return 0
  }

  return Number(reactions.likes || 0) + Number(reactions.dislikes || 0)
}

export const getBlogPosts = async (limit = 9) => {
  const [postsResponse, usersResponse, productsResponse] = await Promise.all([
    api.get('/posts', { params: { limit } }),
    api.get('/users', { params: { limit: 100 } }),
    api.get('/products', { params: { limit: 100 } }),
  ])

  const posts = postsResponse.data?.posts || []
  const users = usersResponse.data?.users || []
  const products = productsResponse.data?.products || []

  return posts.map((post, index) => {
    const author = users.find((user) => user.id === post.userId)
    const mainProduct = products[index % Math.max(products.length, 1)] || {}
    const secondaryProduct = products[(index + 3) % Math.max(products.length, 1)] || {}
    const tertiaryProduct = products[(index + 6) % Math.max(products.length, 1)] || {}

    return {
      ...post,
      authorName: formatAuthorName(author),
      authorEmail: author?.email || 'admin@foodzy.com',
      date: formatDate(index + 1),
      commentsCount: Math.max(3, Math.round(getReactionCount(post.reactions) / 2)),
      heroImage: mainProduct.images?.[0] || mainProduct.thumbnail || 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80',
      galleryImages: [
        mainProduct.images?.[1] || secondaryProduct.thumbnail || mainProduct.thumbnail,
        tertiaryProduct.images?.[0] || tertiaryProduct.thumbnail || secondaryProduct.thumbnail,
      ].filter(Boolean),
      galleryCaptions: [
        `${post.tags?.[0] || 'Fresh'} lorem ipsum dolor consectetur adipisicing elit. Molestias, dolorum!`,
        `${post.tags?.[1] || 'Healthy'} lorem ipsum dolor consectetur adipisicing elit. Molestias, dolorum!`,
      ],
    }
  })
}
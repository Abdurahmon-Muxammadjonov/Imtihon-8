import { createBrowserRouter } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import Product from './pages/Product'
import Blog from './pages/Blog'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import StaticPage from './pages/StaticPage'
import ProductDetailPage from './pages/ProductDetailPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about/:id',
        element: <ProductDetailPage />,
      },
      {
        path: 'products/:id',
        element: <ProductDetailPage />,
      },
      {
        path: 'category',
        element: <StaticPage title="Category" description="Bu bo‘lim router orqali ulandi. Keyin category kontentini shu sahifaga qo‘shish mumkin." />,
      },
      {
        path: 'products',
        element: <Product />,
      },
      {
        path: 'pages',
        element: <StaticPage title="Pages" description="Bu umumiy sahifa ham router bilan ulandi." />,
      },
      {
        path: 'blog',
        element: <Blog />,
      },
      {
        path: 'elements',
        element: <StaticPage title="Elements" description="Bu elements sahifasi ham router bilan ishlaydi." />,
      },
      {
        path: 'account',
        element: <StaticPage title="Account" description="Bu account sahifasi router orqali ulandi." />,
      },
      {
        path: 'wishlist',
        element: <StaticPage title="Wishlist" description="Bu wishlist sahifasi router orqali ulandi." />,
      },
      {
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'checkout',
        element: <Checkout />,
      },
    ],
  },
])

export default router

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'react-imtihon-cart-items'

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') {
      return []
    }

    try {
      const savedItems = window.localStorage.getItem(STORAGE_KEY)
      return savedItems ? JSON.parse(savedItems) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const updateQuantity = (productId, nextQty) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, qty: Math.max(1, nextQty) }
            : item,
        ),
    )
  }

  const incrementQuantity = (productId) => {
    const item = items.find((entry) => entry.id === productId)

    if (!item) {
      return
    }

    updateQuantity(productId, item.qty + 1)
  }

  const decrementQuantity = (productId) => {
    const item = items.find((entry) => entry.id === productId)

    if (!item) {
      return
    }

    if (item.qty === 1) {
      setItems((prev) => prev.filter((entry) => entry.id !== productId))
      return
    }

    updateQuantity(productId, item.qty - 1)
  }

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const clearCart = () => {
    setItems([])
  }

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0) * item.qty, 0),
    [items],
  )

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        incrementQuantity,
        decrementQuantity,
        removeFromCart,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

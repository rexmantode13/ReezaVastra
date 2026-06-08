import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rv-cart') || '[]') } catch { return [] }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => { localStorage.setItem('rv-cart', JSON.stringify(items)) }, [items])

  const addItem = (product, size = 'Free Size', qty = 1) => {
    setItems(prev => {
      const key = `${product.id}-${size}`
      const exists = prev.find(i => i.key === key)
      if (exists) return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { ...product, size, qty, key }]
    })
    setOpen(true)
  }

  const removeItem = key => setItems(prev => prev.filter(i => i.key !== key))
  const updateQty = (key, qty) => {
    if (qty < 1) return removeItem(key)
    setItems(prev => prev.map(i => i.key === key ? { ...i, qty } : i))
  }
  const clearCart = () => setItems([])
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count, open, setOpen }}>
      {children}
    </CartContext.Provider>
  )
}

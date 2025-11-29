'use client'

import { useState } from 'react'
import { Restaurant, MenuItem } from '@/types'
import { useCart } from '@/contexts/CartContext'
import { X, Plus, Minus, ShoppingCart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface MenuModalProps {
  restaurant: Restaurant
  onClose: () => void
}

export default function MenuModal({ restaurant, onClose }: MenuModalProps) {
  const { addToCart, cart } = useCart()
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const getQuantity = (itemId: string) => {
    const cartItem = cart.find((item) => item.id === itemId)
    return cartItem ? cartItem.quantity : quantities[itemId] || 0
  }

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item)
    setQuantities((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }))
  }

  const handleIncrement = (item: MenuItem) => {
    addToCart(item)
    setQuantities((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }))
  }

  const handleDecrement = (item: MenuItem) => {
    const currentQty = getQuantity(item.id)
    if (currentQty > 0) {
      setQuantities((prev) => ({ ...prev, [item.id]: Math.max(0, (prev[item.id] || 0) - 1) }))
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-3xl font-bold mb-2">{restaurant.name}</h2>
            <p className="text-orange-100">{restaurant.cuisine} Cuisine • {restaurant.menu.length} items</p>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {restaurant.menu.map((item, index) => {
                const quantity = getQuantity(item.id)
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all"
                  >
                    <div className="text-6xl">{item.image}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                      <p className="text-2xl font-bold text-orange-600">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {quantity > 0 ? (
                        <div className="flex items-center gap-2 bg-orange-100 rounded-full px-3 py-1">
                          <button
                            onClick={() => handleDecrement(item)}
                            className="p-1 hover:bg-orange-200 rounded-full transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-orange-600 min-w-[2ch] text-center">{quantity}</span>
                          <button
                            onClick={() => handleIncrement(item)}
                            className="p-1 hover:bg-orange-200 rounded-full transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full hover:from-orange-600 hover:to-red-600 transition-all shadow-lg"
                        >
                          <Plus className="w-4 h-4" />
                          Add
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <button
              onClick={onClose}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}


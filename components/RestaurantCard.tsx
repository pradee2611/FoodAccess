'use client'

import { Restaurant } from '@/types'
import { Star, Clock, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

interface RestaurantCardProps {
  restaurant: Restaurant
  onClick: () => void
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl"
    >
      <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
        <span className="text-8xl">{restaurant.image}</span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-2xl font-bold text-gray-800">{restaurant.name}</h3>
          <span className="text-sm bg-gray-100 px-2 py-1 rounded-full flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {restaurant.country}
          </span>
        </div>
        <p className="text-gray-600 mb-4">{restaurant.cuisine} Cuisine</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-5 h-5 fill-current" />
            <span className="text-gray-700 font-semibold">{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{restaurant.deliveryTime}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            {restaurant.menu.length} items available
          </p>
        </div>
      </div>
    </motion.div>
  )
}


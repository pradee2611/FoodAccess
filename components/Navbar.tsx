'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { ShoppingCart, LogOut, User, CreditCard, History, Home } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout, canUpdatePayment, canCancelOrder } = useAuth()
  const { getItemCount } = useCart()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'from-purple-500 to-pink-500'
      case 'MANAGER':
        return 'from-blue-500 to-cyan-500'
      case 'MEMBER':
        return 'from-green-500 to-emerald-500'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-6">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
            >
              <Home className="w-6 h-6 text-orange-500" />
              FoodAccess
            </button>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getRoleColor(user.role)}`}></div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <span className="text-xs text-gray-500">({user.role})</span>
                </div>

                {pathname === '/dashboard' && (
                  <button
                    onClick={() => router.push('/cart')}
                    className="relative p-2 text-gray-700 hover:text-orange-500 transition-colors"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    {getItemCount() > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                      >
                        {getItemCount()}
                      </motion.span>
                    )}
                  </button>
                )}

                {canCancelOrder() && (
                  <button
                    onClick={() => router.push('/orders')}
                    className="p-2 text-gray-700 hover:text-orange-500 transition-colors"
                    title="Order History"
                  >
                    <History className="w-6 h-6" />
                  </button>
                )}

                {canUpdatePayment() && (
                  <button
                    onClick={() => router.push('/payment-methods')}
                    className="p-2 text-gray-700 hover:text-orange-500 transition-colors"
                    title="Payment Methods"
                  >
                    <CreditCard className="w-6 h-6" />
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-700 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}


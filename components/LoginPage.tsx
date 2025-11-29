'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, User } from '@/contexts/AuthContext'
import { api } from '@/lib/api'
import { ChefHat, ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const apiUsers = await api.getUsers() as User[]
        setUsers(apiUsers)
      } catch (error) {
        console.error('Failed to fetch users:', error)
        // Fallback to default users
        setUsers([
          { id: '1', name: 'Nick Fury', role: 'ADMIN', country: 'America', email: 'nick@foodaccess.com' },
          { id: '2', name: 'Captain Marvel', role: 'MANAGER', country: 'India', email: 'marvel@foodaccess.com' },
          { id: '3', name: 'Captain America', role: 'MANAGER', country: 'America', email: 'america@foodaccess.com' },
          { id: '4', name: 'Thanos', role: 'MEMBER', country: 'India', email: 'thanos@foodaccess.com' },
          { id: '5', name: 'Thor', role: 'MEMBER', country: 'India', email: 'thor@foodaccess.com' },
          { id: '6', name: 'Travis', role: 'MEMBER', country: 'America', email: 'travis@foodaccess.com' },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const handleLogin = async () => {
    if (selectedUser) {
      try {
        // Call login API
        await api.login(selectedUser.id)
        login(selectedUser)
        router.push('/dashboard')
      } catch (error) {
        console.error('Login failed:', error)
        // Still allow login with local storage
        login(selectedUser)
        router.push('/dashboard')
      }
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-gradient-to-r from-purple-500 to-pink-500'
      case 'MANAGER':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500'
      case 'MEMBER':
        return 'bg-gradient-to-r from-green-500 to-emerald-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getCountryFlag = (country: string) => {
    return country === 'India' ? '🇮🇳' : '🇺🇸'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="inline-block mb-4"
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-full">
              <ChefHat className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
            FoodAccess
          </h1>
          <p className="text-gray-600 text-lg">Select your account to continue</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading users...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map((user, index) => (
            <motion.button
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedUser(user)}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                selectedUser?.id === user.id
                  ? 'border-orange-500 shadow-2xl scale-105 bg-white'
                  : 'border-gray-200 hover:border-orange-300 hover:shadow-lg bg-white/80 backdrop-blur-sm'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`${getRoleColor(user.role)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                  {user.role}
                </div>
                <span className="text-2xl">{getCountryFlag(user.country)}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-xs text-gray-400 mt-2">{user.country}</p>
            </motion.button>
            ))}
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
          disabled={!selectedUser}
          className={`mt-8 w-full py-4 rounded-xl font-semibold text-white text-lg flex items-center justify-center gap-2 transition-all ${
            selectedUser
              ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Continue
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  )
}


'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { api } from '@/lib/api'

export type UserRole = 'ADMIN' | 'MANAGER' | 'MEMBER'
export type Country = 'India' | 'America'

export interface User {
  id: string
  name: string
  role: UserRole
  country: Country
  email: string
}

interface AuthContextType {
  user: User | null
  login: (user: User) => void
  logout: () => void
  canViewRestaurants: () => boolean
  canCreateOrder: () => boolean
  canPlaceOrder: () => boolean
  canCancelOrder: () => boolean
  canUpdatePayment: () => boolean
  isAdmin: () => boolean
  isManager: () => boolean
  isMember: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// Fallback users (used if API fails)
const FALLBACK_USERS: User[] = [
  { id: '1', name: 'Nick Fury', role: 'ADMIN', country: 'America', email: 'nick@foodaccess.com' },
  { id: '2', name: 'Captain Marvel', role: 'MANAGER', country: 'India', email: 'marvel@foodaccess.com' },
  { id: '3', name: 'Captain America', role: 'MANAGER', country: 'America', email: 'america@foodaccess.com' },
  { id: '4', name: 'Thanos', role: 'MEMBER', country: 'India', email: 'thanos@foodaccess.com' },
  { id: '5', name: 'Thor', role: 'MEMBER', country: 'India', email: 'thor@foodaccess.com' },
  { id: '6', name: 'Travis', role: 'MEMBER', country: 'America', email: 'travis@foodaccess.com' },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>(FALLBACK_USERS)

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }

    // Fetch users from API
    const fetchUsers = async () => {
      try {
        const apiUsers = await api.getUsers() as User[]
        setUsers(apiUsers)
        USERS = apiUsers
      } catch (error) {
        console.error('Failed to fetch users from API, using fallback:', error)
        setUsers(FALLBACK_USERS)
        USERS = FALLBACK_USERS
      }
    }
    fetchUsers()
  }, [])

  const login = (selectedUser: User) => {
    setUser(selectedUser)
    localStorage.setItem('user', JSON.stringify(selectedUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('cart')
  }

  const canViewRestaurants = () => {
    if (!user) return false
    return user.role === 'ADMIN' || user.role === 'MANAGER' || user.role === 'MEMBER'
  }

  const canCreateOrder = () => {
    if (!user) return false
    return user.role === 'ADMIN' || user.role === 'MANAGER' || user.role === 'MEMBER'
  }

  const canPlaceOrder = () => {
    if (!user) return false
    return user.role === 'ADMIN' || user.role === 'MANAGER'
  }

  const canCancelOrder = () => {
    if (!user) return false
    return user.role === 'ADMIN' || user.role === 'MANAGER'
  }

  const canUpdatePayment = () => {
    if (!user) return false
    return user.role === 'ADMIN'
  }

  const isAdmin = () => user?.role === 'ADMIN'
  const isManager = () => user?.role === 'MANAGER'
  const isMember = () => user?.role === 'MEMBER'

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        canViewRestaurants,
        canCreateOrder,
        canPlaceOrder,
        canCancelOrder,
        canUpdatePayment,
        isAdmin,
        isManager,
        isMember,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Export users - will be populated from API
export let USERS: User[] = FALLBACK_USERS


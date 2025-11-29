'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import CartContent from '@/components/CartContent'
import Navbar from '@/components/Navbar'

export default function CartPage() {
  const router = useRouter()
  const { user, canCreateOrder } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    if (!canCreateOrder()) {
      router.push('/unauthorized')
      return
    }
  }, [user, canCreateOrder, router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Navbar />
      <CartContent />
    </div>
  )
}


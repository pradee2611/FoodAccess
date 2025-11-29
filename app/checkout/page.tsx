'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import CheckoutContent from '@/components/CheckoutContent'
import Navbar from '@/components/Navbar'

export default function CheckoutPage() {
  const router = useRouter()
  const { user, canPlaceOrder } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    if (!canPlaceOrder()) {
      router.push('/unauthorized')
      return
    }
  }, [user, canPlaceOrder, router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Navbar />
      <CheckoutContent />
    </div>
  )
}


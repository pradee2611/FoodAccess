'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Order } from '@/types'
import Navbar from '@/components/Navbar'
import OrdersContent from '@/components/OrdersContent'

export default function OrdersPage() {
  const router = useRouter()
  const { user, canCancelOrder } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    if (!canCancelOrder()) {
      router.push('/unauthorized')
      return
    }
  }, [user, canCancelOrder, router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Navbar />
      <OrdersContent />
    </div>
  )
}


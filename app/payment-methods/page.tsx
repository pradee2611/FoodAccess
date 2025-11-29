'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import Navbar from '@/components/Navbar'
import PaymentMethodsContent from '@/components/PaymentMethodsContent'

export default function PaymentMethodsPage() {
  const router = useRouter()
  const { user, canUpdatePayment } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    if (!canUpdatePayment()) {
      router.push('/unauthorized')
      return
    }
  }, [user, canUpdatePayment, router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Navbar />
      <PaymentMethodsContent />
    </div>
  )
}


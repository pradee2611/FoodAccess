'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import DashboardContent from '@/components/DashboardContent'
import Navbar from '@/components/Navbar'

export default function DashboardPage() {
  const router = useRouter()
  const { user, canViewRestaurants } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    if (!canViewRestaurants()) {
      router.push('/unauthorized')
      return
    }
  }, [user, canViewRestaurants, router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Navbar />
      <DashboardContent />
    </div>
  )
}


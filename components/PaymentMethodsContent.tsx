'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'
import { PaymentMethod } from '@/types'
import { CreditCard, Plus, Trash2, Star, Check } from 'lucide-react'
import { motion } from 'framer-motion'

export default function PaymentMethodsContent() {
  const router = useRouter()
  const { user } = useAuth()
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    type: 'card' as 'card' | 'paypal' | 'bank',
    name: '',
    last4: '',
  })

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        setLoading(true)
        const methods = await api.getPaymentMethods() as PaymentMethod[]
        setPaymentMethods(methods)
        setError(null)
      } catch (err: any) {
        console.error('Failed to fetch payment methods:', err)
        setError(err.message || 'Failed to load payment methods')
      } finally {
        setLoading(false)
      }
    }
    fetchPaymentMethods()
  }, [])

  const handleAddPayment = async () => {
    if (!formData.name) return

    try {
      const response = await api.createPaymentMethod({
        type: formData.type,
        name: formData.name,
        last4: formData.last4 || undefined,
      }) as { paymentMethod: PaymentMethod }
      
      setPaymentMethods([...paymentMethods, response.paymentMethod])
      setFormData({ type: 'card', name: '', last4: '' })
      setShowAddForm(false)
    } catch (error: any) {
      console.error('Failed to add payment method:', error)
      alert(error.message || 'Failed to add payment method. Please try again.')
    }
  }

  const handleSetDefault = async (id: string) => {
    try {
      const response = await api.updatePaymentMethod(id, { isDefault: true }) as { paymentMethod: PaymentMethod }
      setPaymentMethods(paymentMethods.map(method => 
        method.id === id ? response.paymentMethod : { ...method, isDefault: false }
      ))
    } catch (error: any) {
      console.error('Failed to set default payment method:', error)
      alert(error.message || 'Failed to set default payment method. Please try again.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this payment method?')) return

    try {
      await api.deletePaymentMethod(id)
      const updated = paymentMethods.filter((method) => method.id !== id)
      // Ensure at least one default remains
      if (updated.length > 0 && !updated.some((m) => m.isDefault)) {
        // Set first one as default via API
        try {
          await api.updatePaymentMethod(updated[0].id, { isDefault: true })
          updated[0].isDefault = true
        } catch (e) {
          console.error('Failed to set default:', e)
        }
      }
      setPaymentMethods(updated)
    } catch (error: any) {
      console.error('Failed to delete payment method:', error)
      alert(error.message || 'Failed to delete payment method. Please try again.')
    }
  }

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card':
        return <CreditCard className="w-6 h-6" />
      case 'paypal':
        return <span className="text-2xl">💳</span>
      case 'bank':
        return <span className="text-2xl">🏦</span>
      default:
        return <CreditCard className="w-6 h-6" />
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Payment Methods</h1>
          <p className="text-gray-600">Manage your payment methods</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add New
        </button>
      </div>

      {/* Add Payment Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Payment Method</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Payment Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="card">Credit/Debit Card</option>
                <option value="paypal">PayPal</option>
                <option value="bank">Bank Account</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Visa ending in 4242"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            {formData.type === 'card' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Last 4 Digits
                </label>
                <input
                  type="text"
                  value={formData.last4}
                  onChange={(e) => setFormData({ ...formData, last4: e.target.value })}
                  placeholder="4242"
                  maxLength={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            )}
            <div className="flex gap-4">
              <button
                onClick={handleAddPayment}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all"
              >
                Add Payment Method
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false)
                  setFormData({ type: 'card', name: '', last4: '' })
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Payment Methods List */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading payment methods...</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : paymentMethods.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No payment methods added yet</p>
          </div>
        ) : (
          paymentMethods.map((method, index) => (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                    {getPaymentIcon(method.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-gray-800">{method.name}</h3>
                      {method.isDefault && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 capitalize">{method.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!method.isDefault && (
                    <button
                      onClick={() => handleSetDefault(method.id)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-2"
                      title="Set as default"
                    >
                      <Star className="w-4 h-4" />
                      Set Default
                    </button>
                  )}
                  {method.isDefault && (
                    <div className="px-4 py-2 bg-orange-100 text-orange-600 rounded-xl flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Default
                    </div>
                  )}
                  <button
                    onClick={() => handleDelete(method.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}


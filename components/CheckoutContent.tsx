'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { api } from '@/lib/api'
import { CreditCard, Lock, ArrowLeft, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { Order, PaymentMethod } from '@/types'

export default function CheckoutContent() {
  const router = useRouter()
  const { user } = useAuth()
  const { cart, getTotal, clearCart } = useCart()
  const [selectedPayment, setSelectedPayment] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState<string>('')
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([])
  const [loadingPaymentMethods, setLoadingPaymentMethods] = useState(true)

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        setLoadingPaymentMethods(true)
        const methods = await api.getPaymentMethods() as PaymentMethod[]
        setPaymentMethods(methods)
        // Set default payment method
        const defaultMethod = methods.find(m => m.isDefault) || methods[0]
        if (defaultMethod) {
          setSelectedPayment(defaultMethod.id)
        }
      } catch (error) {
        console.error('Failed to fetch payment methods:', error)
      } finally {
        setLoadingPaymentMethods(false)
      }
    }
    fetchPaymentMethods()
  }, [])

  const handlePlaceOrder = async () => {
    if (!selectedPayment || cart.length === 0) return

    setIsProcessing(true)
    
    try {
      // Create order items array
      const orderItems = cart.map(item => ({
        id: item.id,
        quantity: item.quantity
      }))

      // Create order via API
      const response = await api.createOrder(orderItems, selectedPayment) as { order: Order }
      const createdOrder = response.order

      // Place the order (checkout & pay)
      const placeResponse = await api.placeOrder(createdOrder.id) as { order: Order }
      const placedOrder = placeResponse.order

      setOrderId(placedOrder.id)
      clearCart()
      setOrderPlaced(true)
    } catch (error: any) {
      console.error('Failed to place order:', error)
      alert(error.message || 'Failed to place order. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-lg p-12 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Placed Successfully! 🎉</h2>
          <p className="text-gray-600 mb-2">Your order ID is:</p>
          <p className="text-2xl font-bold text-orange-600 mb-8">{orderId}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push('/orders')}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all shadow-lg"
            >
              View Orders
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  const subtotal = getTotal()
  const deliveryFee = 2.99
  const tax = subtotal * 0.1
  const total = subtotal + deliveryFee + tax

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.push('/cart')}
        className="flex items-center gap-2 text-gray-600 hover:text-orange-500 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Cart
      </button>

      <h1 className="text-4xl font-bold text-gray-800 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Payment Method Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-800">Payment Method</h2>
            </div>
            <div className="space-y-3">
              {loadingPaymentMethods ? (
                <div className="text-center py-4">
                  <div className="inline-block w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="mt-2 text-sm text-gray-500">Loading payment methods...</p>
                </div>
              ) : paymentMethods.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No payment methods available. Please add one in Payment Methods.</p>
              ) : (
                paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedPayment === method.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={selectedPayment === method.id}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                    className="w-5 h-5 text-orange-500"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{method.name}</p>
                    {method.isDefault && (
                      <p className="text-xs text-gray-500">Default</p>
                    )}
                  </div>
                </label>
                ))
              )}
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.image}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Order Total */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Total</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-2xl font-bold text-gray-800">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing || cart.length === 0 || !selectedPayment || paymentMethods.length === 0}
              className={`w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-lg ${
                isProcessing || cart.length === 0 || !selectedPayment || paymentMethods.length === 0
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Place Order
                </>
              )}
            </button>
            <p className="text-xs text-gray-500 text-center mt-4">
              Your payment information is secure and encrypted
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}


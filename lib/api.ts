// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

// Helper function to get auth headers
const getAuthHeaders = (requireAuth: boolean = true): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }
  
  if (requireAuth) {
    const userStr = typeof window !== 'undefined' ? localStorage.getItem('user') : null
    if (!userStr) {
      throw new Error('User not authenticated')
    }
    const user = JSON.parse(userStr)
    headers['x-user-id'] = user.id
  }
  
  return headers
}

// API Client
class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    requireAuth: boolean = true
  ): Promise<T> {
    try {
      const headers = getAuthHeaders(requireAuth)
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(error.error || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async getUsers() {
    return this.request('/api/auth/users', {}, false)
  }

  async login(userId: string) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    }, false)
  }

  // Restaurant endpoints
  async getRestaurants() {
    return this.request('/api/restaurants')
  }

  async getRestaurant(id: string) {
    return this.request(`/api/restaurants/${id}`)
  }

  async getRestaurantMenu(restaurantId: string) {
    return this.request(`/api/restaurants/${restaurantId}/menu`)
  }

  // Order endpoints
  async getOrders() {
    return this.request('/api/orders')
  }

  async getOrder(id: string) {
    return this.request(`/api/orders/${id}`)
  }

  async createOrder(items: Array<{ id: string; quantity: number }>, paymentMethodId: string) {
    const response = await this.request('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ items, paymentMethodId }),
    }) as { order: any }
    return response
  }

  async placeOrder(orderId: string) {
    const response = await this.request(`/api/orders/${orderId}/place`, {
      method: 'POST',
    }) as { order: any }
    return response
  }

  async cancelOrder(orderId: string) {
    const response = await this.request(`/api/orders/${orderId}/cancel`, {
      method: 'PATCH',
    }) as { order: any }
    return response
  }

  // Payment method endpoints
  async getPaymentMethods() {
    return this.request('/api/payment-methods')
  }

  async getPaymentMethod(id: string) {
    return this.request(`/api/payment-methods/${id}`)
  }

  async createPaymentMethod(data: { type: string; name: string; last4?: string }) {
    const response = await this.request('/api/payment-methods', {
      method: 'POST',
      body: JSON.stringify(data),
    }) as { paymentMethod: any }
    return response
  }

  async updatePaymentMethod(id: string, data: Partial<{ type: string; name: string; last4?: string; isDefault: boolean }>) {
    const response = await this.request(`/api/payment-methods/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }) as { paymentMethod: any }
    return response
  }

  async deletePaymentMethod(id: string) {
    return this.request(`/api/payment-methods/${id}`, {
      method: 'DELETE',
    })
  }
}

export const api = new ApiClient(API_BASE_URL)


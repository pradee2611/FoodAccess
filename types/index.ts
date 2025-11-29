export interface Restaurant {
  id: string
  name: string
  cuisine: string
  rating: number
  deliveryTime: string
  image: string
  country: 'India' | 'America'
  menu: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  restaurantId: string
  restaurantName: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'delivered'
  createdAt: string
  restaurantName: string
}

export interface CartItem {
  id: string
  name: string
  description: string
  price: number
  quantity: number
  image: string
  restaurantId: string
  restaurantName: string
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'bank'
  last4?: string
  name: string
  isDefault: boolean
}


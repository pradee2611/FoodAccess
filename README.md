# FoodAccess - Food Ordering Application

A modern, full-featured food ordering web application built with Next.js, featuring role-based access control (RBAC) and country-based data filtering.

## 🎨 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Role-Based Access Control (RBAC)**: Different permissions for Admin, Manager, and Team Members
- **Country-Based Filtering**: Managers and Members can only see data from their country (Bonus Feature)
- **Restaurant Browsing**: View restaurants and menu items
- **Shopping Cart**: Add items to cart and manage quantities
- **Order Management**: Place orders, view order history, and cancel orders (based on role)
- **Payment Methods**: Manage payment methods (Admin only)

## 👥 User Roles & Permissions

### Admin (Nick Fury)
- ✅ View restaurants & menu items
- ✅ Create order (add food items)
- ✅ Place order (checkout & pay)
- ✅ Cancel order
- ✅ Update payment method
- ✅ Access all countries' data

### Manager (Captain Marvel, Captain America)
- ✅ View restaurants & menu items (country-specific)
- ✅ Create order (add food items)
- ✅ Place order (checkout & pay)
- ✅ Cancel order
- ❌ Update payment method

### Team Member (Thanos, Thor, Travis)
- ✅ View restaurants & menu items (country-specific)
- ✅ Create order (add food items)
- ❌ Place order (checkout & pay)
- ❌ Cancel order
- ❌ Update payment method

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FoodAccess
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Application Screens

### 1. **Login Screen** (`/`)
   - Select from pre-configured users
   - Each user has a role (Admin/Manager/Member) and country (India/America)
   - Beautiful card-based selection interface

### 2. **Dashboard** (`/dashboard`)
   - Browse restaurants with search and filter functionality
   - View restaurant details, ratings, and delivery times
   - Click on restaurant to view menu items
   - Country-based filtering (Managers & Members see only their country)

### 3. **Menu Modal**
   - View all menu items for a restaurant
   - Add items to cart with quantity selection
   - Real-time cart updates

### 4. **Shopping Cart** (`/cart`)
   - View all items in cart grouped by restaurant
   - Update quantities or remove items
   - View order summary with totals
   - Proceed to checkout (if user has permission)

### 5. **Checkout** (`/checkout`)
   - Select payment method
   - Review order summary
   - Place order (Admin & Manager only)
   - Order confirmation screen

### 6. **Order History** (`/orders`)
   - View all past orders
   - Order status tracking
   - Cancel orders (Admin & Manager only)
   - Order details with itemized list

### 7. **Payment Methods** (`/payment-methods`)
   - View all saved payment methods
   - Add new payment methods
   - Set default payment method
   - Delete payment methods
   - **Admin only**

### 8. **Unauthorized** (`/unauthorized`)
   - Access denied page for unauthorized actions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API

## 📁 Project Structure

```
FoodAccess/
├── app/
│   ├── dashboard/       # Dashboard page
│   ├── cart/           # Shopping cart page
│   ├── checkout/       # Checkout page
│   ├── orders/         # Order history page
│   ├── payment-methods/# Payment management page
│   ├── unauthorized/   # Unauthorized access page
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Login page
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── LoginPage.tsx
│   ├── Navbar.tsx
│   ├── DashboardContent.tsx
│   ├── RestaurantCard.tsx
│   ├── MenuModal.tsx
│   ├── CartContent.tsx
│   ├── CheckoutContent.tsx
│   ├── OrdersContent.tsx
│   └── PaymentMethodsContent.tsx
├── contexts/           # React Context providers
│   ├── AuthContext.tsx # Authentication & RBAC
│   └── CartContext.tsx # Shopping cart state
├── types/              # TypeScript type definitions
│   └── index.ts
└── README.md
```

## 🔐 Authentication & Authorization

The application uses a simple authentication system with localStorage for persistence. Users are pre-configured:

- **Nick Fury** - Admin (America)
- **Captain Marvel** - Manager (India)
- **Captain America** - Manager (America)
- **Thanos** - Team Member (India)
- **Thor** - Team Member (India)
- **Travis** - Team Member (America)

RBAC is implemented through the `AuthContext` which provides permission checking functions.

## 🌍 Country-Based Filtering (Bonus Feature)

Managers and Team Members can only see restaurants and data from their assigned country:
- India users see only Indian restaurants
- America users see only American restaurants
- Admin users see all restaurants from both countries

## 💾 Data Storage

Currently, the application uses `localStorage` for:
- User authentication state
- Shopping cart (per user)
- Orders
- Payment methods

In a production environment, this would be replaced with a backend API and database.

## 🎯 Key Features Implementation

1. **RBAC**: Implemented through `AuthContext` with permission checking functions
2. **Country Filtering**: Implemented in `DashboardContent` component
3. **Cart Management**: Persistent cart per user using localStorage
4. **Order Management**: Order creation, viewing, and cancellation
5. **Payment Methods**: CRUD operations for payment methods (Admin only)

## 📝 Notes

- All data is currently stored in localStorage (mock data)
- In a real application, this would connect to a backend API
- The UI is designed to be modern and appealing to younger users
- All screens are fully responsive and work on mobile devices

## 🚀 Deployment

To build for production:

```bash
npm run build
npm start
```

The application can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting platform

## 📧 Contact

For questions or clarifications, reach out at careers@slooze.xyz

---

**Built with ❤️ using Next.js and TypeScript**


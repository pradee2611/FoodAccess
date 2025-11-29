# 🚀 Quick Start Guide

## Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Navigate to http://localhost:3000
```

## 🎮 How to Test

### Test Different User Roles

1. **Login as Admin (Nick Fury)**
   - Can access all features
   - Can see restaurants from both India and America
   - Can manage payment methods
   - Can place and cancel orders

2. **Login as Manager (Captain Marvel - India)**
   - Can see only Indian restaurants
   - Can place and cancel orders
   - Cannot manage payment methods

3. **Login as Team Member (Thanos - India)**
   - Can see only Indian restaurants
   - Can add items to cart
   - Cannot checkout or cancel orders
   - Cannot manage payment methods

### Test Flow

1. **Login** → Select a user
2. **Browse** → View restaurants (filtered by country if not admin)
3. **Add Items** → Click restaurant → Add items to cart
4. **Cart** → View cart → Update quantities
5. **Checkout** → Select payment → Place order (if permitted)
6. **Orders** → View order history → Cancel order (if permitted)
7. **Payment Methods** → Manage methods (Admin only)

## 🎨 UI Highlights

- **Modern Design**: Gradient backgrounds, smooth animations
- **Responsive**: Works on mobile, tablet, and desktop
- **Intuitive**: Clear navigation and visual feedback
- **Attractive**: Designed to appeal to younger users

## 📝 Notes

- All data is stored in browser localStorage
- Cart persists per user
- Orders are saved locally
- Payment methods are stored locally

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Use a different port
npm run dev -- -p 3001
```

**Dependencies not installing?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors?**
```bash
# Check TypeScript version
npx tsc --version
```


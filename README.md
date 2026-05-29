# FormForge3D – UK 3D Printing E-Commerce Platform

A production-ready, full-featured 3D printing e-commerce web application built with React + Vite. Designed for UK-based 3D printing businesses.

---

## 🏗️ Architecture Overview

```
formforge3d/
├── public/                        # Static assets
├── src/
│   ├── App.jsx                    # Root: providers + routing
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Global design system (CSS variables + utilities)
│   │
│   ├── data/
│   │   └── products.js            # Product catalogue, materials, colours, constants
│   │
│   ├── context/
│   │   ├── AuthContext.jsx        # User auth (register, login, session, profile)
│   │   ├── CartContext.jsx        # Cart state (add/remove/qty/coupons/shipping)
│   │   ├── OrdersContext.jsx      # Order management + admin analytics
│   │   └── ToastContext.jsx       # Global toast notifications
│   │
│   ├── utils/
│   │   └── helpers.js             # formatPrice, estimateCustomPrice, validators…
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx         # Responsive nav with user menu + search
│   │   │   └── Footer.jsx         # Full footer with links & contact
│   │   └── catalog/
│   │       └── ProductCard.jsx    # Product card with quick-add, wishlist, rating
│   │
│   └── pages/
│       ├── HomePage.jsx           # Hero slider, featured, how-it-works, stats
│       ├── ShopPage.jsx           # Catalogue with filters, search, sort, categories
│       ├── ProductDetailPage.jsx  # Product detail, tabs, reviews, related
│       ├── CartPage.jsx           # Full cart, shipping selector, coupon codes
│       ├── CheckoutPage.jsx       # 3-step: delivery → payment → review → confirm
│       ├── CustomPrintPage.jsx    # STL/OBJ upload, material/colour/scale config, quote
│       ├── AuthPages.jsx          # Login, Register, Forgot Password
│       ├── OrderPages.jsx         # Order success confirmation + order history
│       ├── ProfilePage.jsx        # Account details, address book, order history
│       ├── AdminDashboard.jsx     # Admin: analytics, orders, product management
│       └── AboutPage.jsx          # About, process, materials, FAQ
└── index.html
```

---

## ✅ Feature Checklist

### 🔐 Authentication
- [x] Register with name, email, password
- [x] Login with session persistence (localStorage)
- [x] Password reset flow (mock email)
- [x] User profile management (name, email, address, phone)
- [x] Admin vs user role separation

### 🛍️ Product Catalogue
- [x] 12 real products across 7 categories
- [x] Search (name, description, tags)
- [x] Filter by category, price range, material, new arrivals
- [x] Sort by featured, price, rating, newest
- [x] Product detail page with image gallery, tabs, reviews
- [x] Related products
- [x] Wishlist (session-level)

### 🛒 Shopping Cart
- [x] Add/remove items
- [x] Update quantities
- [x] Persistent across sessions (localStorage)
- [x] Coupon codes: FORGE10 (10%), FIRSTPRINT (£15), SUMMER20 (20%)
- [x] Free shipping progress bar (threshold: £50)
- [x] Shipping method selector (Standard / Express)

### 💳 Checkout & Payment
- [x] 3-step checkout: Delivery → Payment → Review
- [x] UK address format with county selector + postcode validation
- [x] Mock Stripe card payment (demo mode)
- [x] Full order summary with VAT breakdown
- [x] Order confirmation page with reference number

### 🖨️ Custom 3D Print
- [x] Drag-and-drop file upload (STL, OBJ, 3MF, STEP)
- [x] Material selector (PLA, ABS, PETG, Resin, TPU, Nylon)
- [x] Colour selector (10 colours)
- [x] Dimension inputs (X, Y, Z in mm/cm)
- [x] Complexity level (Simple → Extreme)
- [x] Real-time price estimate with breakdown
- [x] Additional notes field
- [x] Add custom job to cart

### 📦 Order Management
- [x] Order confirmation with unique ID (FF-XXXXXXXX)
- [x] Order history for logged-in users
- [x] Status timeline (Pending → Confirmed → Processing → Printing → Shipped → Delivered)
- [x] Order detail view

### 🔧 Admin Dashboard
- [x] Admin login (admin@formforge3d.co.uk / admin123)
- [x] Analytics: total revenue, orders, pending, custom jobs
- [x] 7-day revenue bar chart
- [x] Order management: view all orders, update status
- [x] Product management: add, edit, delete products
- [x] View custom print job details

### 🎨 UI/UX
- [x] Dark industrial design theme
- [x] Syne + DM Sans typography
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Animated hero with auto-rotating slides
- [x] Toast notification system
- [x] Loading states & skeleton indicators
- [x] Empty states
- [x] 404 page

### 🌍 UK Localisation
- [x] GBP (£) currency throughout
- [x] UK postcode validation
- [x] UK county selector
- [x] UK address format

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Clone or extract the project
cd formforge3d

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview   # Preview production build locally
```

---

## 👤 Test Accounts

### Admin
- **Email:** `admin@formforge3d.co.uk`
- **Password:** `admin123`
- **Access:** `/admin` dashboard

### Customer
Register at `/register` with any email and password.

### Test Payment Card
- **Card:** `4242 4242 4242 4242`
- **Expiry:** Any future date (e.g. `12/26`)
- **CVV:** Any 3 digits (e.g. `123`)

### Coupon Codes
| Code | Discount |
|------|----------|
| `FORGE10` | 10% off |
| `FIRSTPRINT` | £15 off |
| `SUMMER20` | 20% off |

---

## 🔌 Stripe Integration (Production Setup)

This demo uses a simulated payment flow. To enable real Stripe payments:

### 1. Install Stripe packages (already in package.json)
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 2. Create `.env.local`
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_key_here
```

### 3. Replace mock payment in `CheckoutPage.jsx`

Replace the `handlePlaceOrder` simulation with:

```jsx
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

// Inside your component:
const stripe = useStripe()
const elements = useElements()

const handlePlaceOrder = async () => {
  // 1. Create PaymentIntent on your server
  const res = await fetch('/api/create-payment-intent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: Math.round(total * 100), currency: 'gbp' }),
  })
  const { clientSecret } = await res.json()

  // 2. Confirm the payment
  const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
    payment_method: { card: elements.getElement(CardElement) },
  })

  if (error) {
    toast.error(error.message)
  } else if (paymentIntent.status === 'succeeded') {
    const order = createOrder({ ... })
    clearCart()
    navigate(`/order-success/${order.id}`)
  }
}
```

### 4. Backend: Payment Intent endpoint (Node.js/Express example)
```js
app.post('/api/create-payment-intent', async (req, res) => {
  const { amount } = req.body
  const paymentIntent = await stripe.paymentIntents.create({
    amount, // in pence
    currency: 'gbp',
    automatic_payment_methods: { enabled: true },
  })
  res.json({ clientSecret: paymentIntent.client_secret })
})
```

---

## 🔐 Production Security Checklist

Before going live, ensure you:

- [ ] Move all auth logic to a proper backend (Node.js/Next.js/Supabase)
- [ ] Store passwords with bcrypt (never in localStorage)
- [ ] Implement JWT or session-based auth with HTTP-only cookies
- [ ] Use a real database (PostgreSQL, MongoDB)
- [ ] Set up Stripe Webhooks for payment confirmation
- [ ] Add rate limiting to API routes
- [ ] Validate all file uploads server-side (size, MIME type)
- [ ] Set Content-Security-Policy headers
- [ ] Enable HTTPS (SSL certificate)
- [ ] Configure CORS properly

---

## 📧 Email Notifications (Optional)

Integrate with [Resend](https://resend.com) or SendGrid:

```js
// Order confirmation email
import { Resend } from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'orders@formforge3d.co.uk',
  to: order.delivery.email,
  subject: `Order Confirmed – ${order.id}`,
  html: orderConfirmationTemplate(order),
})
```

---

## 🎨 Customisation

### Colours
Edit CSS variables in `src/index.css`:
```css
:root {
  --forge: #ff4d1c;      /* Primary brand colour */
  --electric: #00d4ff;   /* Accent colour */
  --ink: #0a0a0f;        /* Background */
}
```

### Products
Edit `src/data/products.js` to add/modify products:
```js
{
  id: 'p013',
  name: 'Your Product',
  category: 'home-decor',  // must match CATEGORIES
  price: 29.99,
  images: ['https://...'],
  // ...
}
```

### VAT & Shipping
```js
// src/data/products.js
export const VAT_RATE = 0.20              // 20% UK VAT
export const FREE_SHIPPING_THRESHOLD = 50  // £50 free shipping
export const STANDARD_SHIPPING = 4.99
export const EXPRESS_SHIPPING = 9.99
```

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Bundler | Vite 5 |
| Routing | React Router v6 |
| State | React Context + useReducer |
| Styling | CSS Custom Properties (no framework) |
| Icons | Lucide React |
| Payment | Stripe (mock in demo) |
| Storage | localStorage (replace with DB in production) |
| Fonts | Syne + DM Sans (Google Fonts) |

---

## 📁 Data Persistence (Demo vs Production)

| Feature | Demo (localStorage) | Production |
|---------|--------------------|-----------| 
| Users | localStorage | PostgreSQL / Supabase |
| Cart | localStorage | Server-side session |
| Orders | localStorage | Database + webhooks |
| Products | Static JS | CMS / database |
| Auth | localStorage tokens | JWT + HTTP-only cookies |
| Files | Browser File object | AWS S3 / Cloudflare R2 |

---

## 📞 Support

- **Business:** FormForge3D Ltd
- **Email:** hello@formforge3d.co.uk
- **Phone:** 0800 123 4567
- **Location:** Unit 12, Innovation Park, Manchester, M1 5QA

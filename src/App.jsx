// ============================================
// App.jsx – Root with all providers & routing
// ============================================

import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Context providers
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { OrdersProvider } from './context/OrdersContext'
import { ToastProvider } from './context/ToastContext'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Pages
import TermsPage from './pages/TermsPage'
import PrivacyPage from './pages/PrivacyPage'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import CustomPrintPage from './pages/CustomPrintPage'
import ProfilePage from './pages/ProfilePage'
import AdminDashboard from './pages/AdminDashboard'
import AboutPage from './pages/AboutPage'
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages/AuthPages'
import { OrderSuccessPage, OrdersPage } from './pages/OrderPages'

// Route guard for admin
function AdminRoute({ children }) {
  const session = (() => {
    try { return JSON.parse(localStorage.getItem('ff3d_session')) } catch { return null }
  })()
  if (!session?.user?.isAdmin) return <Navigate to="/login" replace />
  return children
}

// Route guard for auth
function ProtectedRoute({ children }) {
  const session = (() => {
    try { return JSON.parse(localStorage.getItem('ff3d_session')) } catch { return null }
  })()
  if (!session?.user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <OrdersProvider>
            <ToastProvider>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Navbar />
                <div style={{ flex: 1 }}>
                  <Routes>
                    {/* Public */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/shop" element={<ShopPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/custom" element={<CustomPrintPage />} />
                    <Route path="/about" element={<AboutPage />} />

                    {/* Auth */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />

                    {/* Protected */}
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/profile" element={<ProfilePage />} />

                    {/* Admin */}
                    <Route
                      path="/admin"
                      element={
                        <AdminRoute>
                          <AdminDashboard />
                        </AdminRoute>
                      }
                    />

                    {/* Fallback */}
                    <Route path="*" element={
                      <main className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '6rem', color: 'var(--forge)', lineHeight: 1 }}>404</div>
                          <h2 style={{ marginBottom: 'var(--space-4)' }}>Page not found</h2>
                          <p style={{ marginBottom: 'var(--space-6)' }}>The page you're looking for doesn't exist.</p>
                          <a href="/" className="btn btn-primary">Go Home</a>
                        </div>
                      </main>
                    } />
                  </Routes>
                </div>
                <Footer />
              </div>
            </ToastProvider>
          </OrdersProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

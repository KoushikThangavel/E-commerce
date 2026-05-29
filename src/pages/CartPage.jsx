// ============================================
// Cart Page – full shopping cart
// ============================================

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Trash2, Plus, Minus, Tag, X,
  ArrowRight, ShoppingBag, Truck, Lock
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
// AFTER (fixed)
import { formatPrice } from '../utils/helpers'
//import { formatPrice, FREE_SHIPPING_THRESHOLD } from '../utils/helpers'
import { FREE_SHIPPING_THRESHOLD as FST, STANDARD_SHIPPING, EXPRESS_SHIPPING } from '../data/products'

export default function CartPage() {
  const navigate = useNavigate()
  const {
    items, subtotal, coupon, couponDiscount, shippingCost,
    vatAmount, total, itemCount, isFreeShipping, freeShippingRemaining,
    removeItem, updateQuantity, clearCart, setShippingMethod,
    shippingMethod, applyCoupon, removeCoupon
  } = useCart()
  const { toast } = useToast()
  const [couponCode, setCouponCode] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return
    setCouponLoading(true)
    try {
      applyCoupon(couponCode)
      toast.success('Coupon applied!')
      setCouponCode('')
    } catch (e) {
      toast.error(e.message)
    }
    setCouponLoading(false)
  }

  if (items.length === 0) {
    return (
      <main className="page">
        <div className="container" style={{ padding: 'var(--space-20) var(--space-6)' }}>
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingCart size={32} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started</p>
            <Link to="/shop" className="btn btn-primary btn-lg">
              <ShoppingBag size={18} /> Start Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div style={{
        background: 'var(--surface-1)',
        borderBottom: '1px solid var(--surface-border)',
        padding: 'var(--space-8) 0',
      }}>
        <div className="container">
          <h1>Shopping Cart</h1>
          <p style={{ color: 'var(--ink-40)' }}>{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {/* Free shipping progress */}
        {!isFreeShipping && (
          <div style={{
            background: 'var(--surface-1)',
            border: '1px solid var(--surface-border)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-4) var(--space-5)',
            marginBottom: 'var(--space-6)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-4)',
          }}>
            <Truck size={20} color="var(--electric)" />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--white)', marginBottom: 6 }}>
                Add <strong style={{ color: 'var(--electric)' }}>{formatPrice(freeShippingRemaining)}</strong> more for free delivery!
              </p>
              <div style={{ height: 4, background: 'var(--surface-3)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  background: 'var(--electric)',
                  width: `${(subtotal / FST) * 100}%`,
                  borderRadius: 2,
                  transition: 'width 0.4s var(--ease-out)',
                }} />
              </div>
            </div>
          </div>
        )}

        {isFreeShipping && (
          <div style={{
            background: 'rgba(0,200,117,0.1)',
            border: '1px solid rgba(0,200,117,0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-3) var(--space-5)',
            marginBottom: 'var(--space-6)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.9rem',
            color: 'var(--success)',
          }}>
            <Truck size={18} /> You've unlocked free standard delivery! 🎉
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-8)', alignItems: 'flex-start' }}>
          {/* Cart items */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-body)' }}>Your Items</h3>
              <button
                onClick={() => { clearCart(); toast.info('Cart cleared') }}
                style={{ fontSize: '0.85rem', color: 'var(--ink-40)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
              >
                <X size={14} /> Clear all
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {items.map(item => (
                <div
                  key={item.cartId}
                  className="card"
                  style={{
                    display: 'flex',
                    gap: 'var(--space-4)',
                    padding: 'var(--space-4)',
                    alignItems: 'flex-start',
                  }}
                >
                  {/* Image */}
                  <Link to={item.isCustom ? '/custom' : `/product/${item.productId}`}>
                    <div style={{
                      width: 80, height: 80,
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      background: 'var(--surface-2)',
                      flexShrink: 0,
                    }}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-60)' }}>
                          <ShoppingBag size={24} />
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <Link to={item.isCustom ? '/custom' : `/product/${item.productId}`} style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--white)' }}>
                          {item.name}
                        </Link>
                        {item.isCustom && <span className="badge badge-forge" style={{ marginLeft: 8 }}>Custom</span>}
                        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 4, flexWrap: 'wrap' }}>
                          {item.material && (
                            <span style={{ fontSize: '0.78rem', color: 'var(--ink-40)' }}>Material: {item.material}</span>
                          )}
                          {item.colour && (
                            <span style={{ fontSize: '0.78rem', color: 'var(--ink-40)' }}>Colour: {item.colour}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => { removeItem(item.cartId); toast.info('Item removed') }}
                        style={{
                          background: 'none', border: 'none',
                          color: 'var(--ink-60)', cursor: 'pointer',
                          padding: 4, borderRadius: 'var(--radius-sm)',
                          transition: 'color 0.15s',
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-3)' }}>
                      <div className="qty-control">
                        <button className="qty-btn" onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>
                          <Minus size={13} />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>
                          <Plus size={13} />
                        </button>
                      </div>
                      <div>
                        <span className="price">{formatPrice(item.price * item.quantity)}</span>
                        {item.quantity > 1 && (
                          <span style={{ fontSize: '0.78rem', color: 'var(--ink-40)', marginLeft: 6 }}>
                            {formatPrice(item.price)} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 'var(--space-5)', color: 'var(--forge)', fontWeight: 600, fontSize: '0.9rem' }}>
              ← Continue Shopping
            </Link>
          </div>

          {/* Order summary */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 16px)' }}>
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-5)', fontFamily: 'var(--font-display)' }}>Order Summary</h3>

              {/* Shipping method */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Shipping
                </div>
                {[
                  { id: 'standard', label: 'Standard (3–5 days)', price: isFreeShipping ? 0 : STANDARD_SHIPPING },
                  { id: 'express', label: 'Express (1–2 days)', price: EXPRESS_SHIPPING },
                ].map(opt => (
                  <label key={opt.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${shippingMethod === opt.id ? 'var(--forge)' : 'var(--surface-border)'}`,
                    background: shippingMethod === opt.id ? 'var(--forge-glow)' : 'transparent',
                    cursor: 'pointer',
                    marginBottom: 6,
                    transition: 'all 0.15s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem' }}>
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === opt.id}
                        onChange={() => setShippingMethod(opt.id)}
                        style={{ accentColor: 'var(--forge)' }}
                      />
                      {opt.label}
                    </div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: opt.price === 0 ? 'var(--success)' : 'var(--white)' }}>
                      {opt.price === 0 ? 'FREE' : formatPrice(opt.price)}
                    </span>
                  </label>
                ))}
              </div>

              {/* Coupon */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Coupon Code
                </div>
                {coupon ? (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 'var(--space-3)',
                    background: 'rgba(0,200,117,0.1)',
                    border: '1px solid rgba(0,200,117,0.3)',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Tag size={14} color="var(--success)" />
                      <span style={{ fontSize: '0.88rem', color: 'var(--success)', fontWeight: 600 }}>{coupon.code}</span>
                    </div>
                    <button onClick={removeCoupon} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)' }}>
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value)}
                      placeholder="Enter code"
                      className="form-input"
                      style={{ flex: 1 }}
                      onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    />
                    <button
                      onClick={handleApplyCoupon}
                      disabled={couponLoading || !couponCode}
                      className="btn btn-secondary"
                      style={{ flexShrink: 0 }}
                    >
                      Apply
                    </button>
                  </div>
                )}
                <p style={{ fontSize: '0.75rem', color: 'var(--ink-40)', marginTop: 6 }}>
                  Try: FORGE10, FIRSTPRINT, SUMMER20
                </p>
              </div>

              <hr className="divider" />

              {/* Totals */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--ink-40)' }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--success)' }}>Discount ({coupon.code})</span>
                    <span style={{ color: 'var(--success)' }}>–{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--ink-40)' }}>Shipping</span>
                  <span style={{ color: shippingCost === 0 ? 'var(--success)' : 'var(--white)' }}>
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--ink-40)' }}>VAT (20%)</span>
                  <span>{formatPrice(vatAmount)}</span>
                </div>
                <hr className="divider" style={{ margin: '4px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' }}>
                  <span>Total</span>
                  <span className="text-forge">{formatPrice(total)}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--ink-60)' }}>VAT included. All prices in GBP.</p>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-5)' }}
              >
                <Lock size={16} /> Proceed to Checkout <ArrowRight size={16} />
              </button>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
                {['visa', 'mastercard', 'amex', 'paypal'].map(card => (
                  <div key={card} style={{
                    padding: '4px 10px',
                    background: 'var(--surface-2)',
                    borderRadius: 4,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: 'var(--ink-40)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    border: '1px solid var(--surface-border)',
                  }}>
                    {card}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

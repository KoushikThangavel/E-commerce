// ============================================
// ProductCard – reusable product display
// ============================================

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star, Zap } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import { formatPrice } from '../../utils/helpers'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [wishlisted, setWishlisted] = useState(false)
  const [adding, setAdding] = useState(false)

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    setAdding(true)

    // Simulate brief delay for feedback
    await new Promise(r => setTimeout(r, 300))

    addItem({
      cartId: `${product.id}-default`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      material: product.material,
      quantity: 1,
    })

    toast.success(`${product.name} added to cart`)
    setAdding(false)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setWishlisted(v => !v)
    toast.info(wishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const discount = product.comparePrice
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : null

  const fullStars = Math.floor(product.rating)

  return (
    <Link
      to={`/product/${product.id}`}
      className="card card-hover"
      style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
    >
      {/* Image */}
      <div style={{ position: 'relative', paddingBottom: '75%', background: 'var(--surface-2)', overflow: 'hidden' }}>
        <img
          src={product.images[0]}
          alt={product.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s var(--ease-out)',
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          loading="lazy"
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {discount && (
            <span className="badge badge-forge">–{discount}%</span>
          )}
          {product.new && (
            <span className="badge badge-electric">New</span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="badge badge-warning">Low stock</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          style={{
            position: 'absolute',
            top: 10, right: 10,
            width: 34, height: 34,
            background: 'rgba(10,10,15,0.7)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--surface-border)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            color: wishlisted ? '#ff3b5c' : 'var(--ink-40)',
          }}
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick add */}
        <button
          onClick={handleAddToCart}
          disabled={adding || product.stock === 0}
          style={{
            position: 'absolute',
            bottom: 10, left: '50%',
            transform: 'translateX(-50%) translateY(8px)',
            opacity: 0,
            background: 'var(--forge)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            padding: '8px 16px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            whiteSpace: 'nowrap',
            transition: 'all 0.25s var(--ease-out)',
          }}
          className="quick-add-btn"
        >
          {adding ? <span className="spinner" style={{ width: 14, height: 14 }} /> : <ShoppingCart size={14} />}
          {product.stock === 0 ? 'Out of Stock' : 'Quick Add'}
        </button>

        <style>{`
          .card:hover .quick-add-btn {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        `}</style>
      </div>

      {/* Info */}
      <div style={{ padding: 'var(--space-4)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {/* Category */}
        <span style={{ fontSize: '0.75rem', color: 'var(--ink-40)', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 600 }}>
          {product.category.replace('-', ' ')}
        </span>

        {/* Name */}
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--white)', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>
          {product.name}
        </h3>

        {/* Stars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < fullStars ? 'currentColor' : 'none'}
                stroke="currentColor"
              />
            ))}
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-40)' }}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 'auto', paddingTop: 4 }}>
          <span className="price" style={{ fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
          {product.comparePrice && (
            <span className="price-original">{formatPrice(product.comparePrice)}</span>
          )}
        </div>

        {/* Material badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Zap size={11} color="var(--ink-60)" />
          <span style={{ fontSize: '0.76rem', color: 'var(--ink-60)' }}>{product.material}</span>
        </div>
      </div>
    </Link>
  )
}

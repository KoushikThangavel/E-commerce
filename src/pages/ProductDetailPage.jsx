// ============================================
// Product Detail Page
// ============================================

import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Heart, Star, Truck, Shield, Zap,
  ArrowLeft, Check, Plus, Minus, Share2, Package
} from 'lucide-react'
import { PRODUCTS, COLOURS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice, generateCartId } from '../utils/helpers'
import ProductCard from '../components/catalog/ProductCard'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { toast } = useToast()

  const product = PRODUCTS.find(p => p.id === id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColour, setSelectedColour] = useState(COLOURS[0])
  const [quantity, setQuantity] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [adding, setAdding] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <main className="page">
        <div className="container" style={{ padding: 'var(--space-20)', textAlign: 'center' }}>
          <h2>Product not found</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: 'var(--space-5)' }}>
            Back to Shop
          </Link>
        </div>
      </main>
    )
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const fullStars = Math.floor(product.rating)
  const discount = product.comparePrice ? Math.round((1 - product.price / product.comparePrice) * 100) : null

  const handleAddToCart = async () => {
    setAdding(true)
    await new Promise(r => setTimeout(r, 300))

    addItem({
      cartId: generateCartId(product.id, { colour: selectedColour.id }),
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      material: product.material,
      colour: selectedColour.name,
      quantity,
    })

    toast.success(`${product.name} added to cart`)
    setAdding(false)
  }

  const handleBuyNow = async () => {
    await handleAddToCart()
    navigate('/checkout')
  }

  return (
    <main className="page">
      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {/* Breadcrumbs */}
        <nav className="breadcrumbs" style={{ marginBottom: 'var(--space-6)' }}>
          <Link to="/">Home</Link>
          <span className="separator">›</span>
          <Link to="/shop">Shop</Link>
          <span className="separator">›</span>
          <Link to={`/shop?category=${product.category}`}>{product.category.replace('-', ' ')}</Link>
          <span className="separator">›</span>
          <span className="current">{product.name}</span>
        </nav>

        {/* Main product layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-12)',
          marginBottom: 'var(--space-12)',
        }}>
          {/* Images */}
          <div>
            {/* Main image */}
            <div style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              background: 'var(--surface-2)',
              aspectRatio: '4/3',
              marginBottom: 'var(--space-4)',
              position: 'relative',
            }}>
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {discount && (
                <span className="badge badge-forge" style={{ position: 'absolute', top: 16, left: 16 }}>
                  –{discount}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    style={{
                      width: 80, height: 60,
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: `2px solid ${i === selectedImage ? 'var(--forge)' : 'var(--surface-border)'}`,
                      cursor: 'pointer',
                      transition: 'border-color 0.2s',
                      padding: 0,
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            {/* Category */}
            <span style={{ fontSize: '0.8rem', color: 'var(--forge)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {product.category.replace('-', ' ')}
              {product.new && <span className="badge badge-electric" style={{ marginLeft: 8 }}>New</span>}
            </span>

            <h1 style={{ fontSize: '2rem', marginTop: 8, marginBottom: 'var(--space-4)' }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)' }}>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < fullStars ? 'currentColor' : 'none'} stroke="currentColor" />
                ))}
              </div>
              <span style={{ fontWeight: 600, color: 'var(--white)' }}>{product.rating}</span>
              <span style={{ color: 'var(--ink-40)', fontSize: '0.9rem' }}>({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 'var(--space-6)' }}>
              <span className="price" style={{ fontSize: '2rem' }}>{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <span className="price-original" style={{ fontSize: '1.2rem' }}>{formatPrice(product.comparePrice)}</span>
              )}
            </div>

            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 'var(--space-6)' }}>
              {product.description}
            </p>

            {/* Colour selection */}
            <div style={{ marginBottom: 'var(--space-5)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 'var(--space-3)', color: 'var(--ink-20)' }}>
                Colour: <span style={{ color: 'var(--white)' }}>{selectedColour.name}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {COLOURS.map(colour => (
                  <button
                    key={colour.id}
                    onClick={() => setSelectedColour(colour)}
                    title={colour.name}
                    style={{
                      width: 28, height: 28,
                      borderRadius: '50%',
                      background: colour.hex,
                      border: selectedColour.id === colour.id
                        ? '3px solid var(--forge)'
                        : '2px solid var(--surface-border)',
                      cursor: 'pointer',
                      transition: 'transform 0.15s, border 0.15s',
                      transform: selectedColour.id === colour.id ? 'scale(1.2)' : 'scale(1)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 'var(--space-3)', color: 'var(--ink-20)' }}>
                Quantity
              </div>
              <div className="qty-control" style={{ width: 'fit-content' }}>
                <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                  <Minus size={14} />
                </button>
                <span className="qty-value">{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>
                  <Plus size={14} />
                </button>
              </div>
              {product.stock <= 10 && (
                <p style={{ fontSize: '0.8rem', color: 'var(--warning)', marginTop: 6 }}>
                  Only {product.stock} left in stock
                </p>
              )}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
              >
                {adding
                  ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Adding…</>
                  : <><ShoppingCart size={18} /> Add to Cart</>
                }
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="btn btn-secondary btn-lg"
                style={{ flex: 1 }}
              >
                Buy Now
              </button>
              <button
                onClick={() => { setWishlisted(v => !v); toast.info(wishlisted ? 'Removed from wishlist' : 'Added to wishlist') }}
                style={{
                  width: 52, height: 52,
                  background: 'var(--surface-2)',
                  border: `1px solid ${wishlisted ? 'var(--error)' : 'var(--surface-border)'}`,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  color: wishlisted ? 'var(--error)' : 'var(--ink-40)',
                  transition: 'all 0.2s',
                }}
              >
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust icons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              {[
                { Icon: Truck, title: 'Free delivery', desc: 'On orders over £50' },
                { Icon: Shield, title: 'Quality guaranteed', desc: 'Or we reprint it free' },
                { Icon: Package, title: 'Secure packaging', desc: 'Safe & sustainable' },
                { Icon: Zap, title: 'Fast turnaround', desc: '3–5 working days' },
              ].map(({ Icon, title, desc }, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: 10,
                  padding: 'var(--space-3)',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--surface-border)',
                }}>
                  <Icon size={18} color="var(--forge)" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--white)' }}>{title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-40)' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description / Specs */}
        <div className="card" style={{ marginBottom: 'var(--space-12)' }}>
          <div className="tabs" style={{ padding: '0 var(--space-5)' }}>
            {['description', 'specifications', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ padding: 'var(--space-6) var(--space-6)' }}>
            {activeTab === 'description' && (
              <div>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 'var(--space-5)' }}>{product.description}</p>
                <h4 style={{ marginBottom: 'var(--space-3)' }}>Features</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {product.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem', color: 'var(--ink-20)' }}>
                      <Check size={16} color="var(--success)" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                {[
                  { label: 'Material', value: product.material },
                  { label: 'Weight', value: product.weight },
                  { label: 'Dimensions', value: product.dimensions },
                  { label: 'Print Time', value: product.printTime },
                  { label: 'Category', value: product.category.replace('-', ' ') },
                  { label: 'Stock', value: `${product.stock} units` },
                ].map(({ label, value }, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'var(--surface-2)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.9rem',
                  }}>
                    <span style={{ color: 'var(--ink-40)' }}>{label}</span>
                    <span style={{ fontWeight: 600, color: 'var(--white)' }}>{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '3rem', color: 'var(--forge)' }}>
                      {product.rating}
                    </div>
                    <div className="stars" style={{ justifyContent: 'center', marginBottom: 4 }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < fullStars ? 'currentColor' : 'none'} stroke="currentColor" />
                      ))}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--ink-40)' }}>{product.reviewCount} reviews</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    {[5,4,3,2,1].map(n => (
                      <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--ink-40)', width: 8 }}>{n}</span>
                        <div style={{ flex: 1, height: 6, background: 'var(--surface-3)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%',
                            background: 'var(--warning)',
                            width: `${n === 5 ? 70 : n === 4 ? 20 : n === 3 ? 7 : 3}%`,
                            borderRadius: 3,
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample reviews */}
                {[
                  { name: 'Sarah M.', rating: 5, date: '12 Mar 2025', text: 'Absolutely stunning quality. The detail is incredible and it arrived well-packaged. Will definitely order again!' },
                  { name: 'James T.', rating: 5, date: '28 Feb 2025', text: 'Exactly as described. Fast delivery and great communication from FormForge. Highly recommended.' },
                  { name: 'Alice P.', rating: 4, date: '10 Feb 2025', text: 'Really pleased with the result. Slight colour variation from the photo but still very nice.' },
                ].map((review, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                      <div>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{review.name}</span>
                        <div className="stars" style={{ marginTop: 2 }}>
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} size={12} fill={j < review.rating ? 'currentColor' : 'none'} stroke="currentColor" />
                          ))}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--ink-40)' }}>{review.date}</span>
                    </div>
                    <p style={{ fontSize: '0.9rem' }}>{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section>
            <div className="section-label">More like this</div>
            <h2 style={{ marginBottom: 'var(--space-6)' }}>Related Products</h2>
            <div className="grid-products">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

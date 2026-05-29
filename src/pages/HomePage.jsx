// ============================================
// Homepage – hero + featured products + CTAs
// ============================================

import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, Shield, Truck, Star, Upload,
  ChevronRight, Award, Clock, Recycle
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/catalog/ProductCard'
import { formatPrice } from '../utils/helpers'

const FEATURED = PRODUCTS.filter(p => p.featured)
const STATS = [
  { value: '10,000+', label: 'Products Printed' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '48hr', label: 'Average Turnaround' },
  { value: '50+', label: 'Materials Available' },
]

const FEATURES = [
  { Icon: Zap, title: 'Fast Turnaround', desc: 'Most standard orders delivered within 3–5 working days across mainland UK.' },
  { Icon: Shield, title: 'Quality Guaranteed', desc: 'Each print is quality-checked by our technicians before dispatch. Not happy? We\'ll reprint it.' },
  { Icon: Truck, title: 'Free UK Delivery', desc: 'Free standard shipping on all orders over £50. Express next-day available.' },
  { Icon: Recycle, title: 'Eco-Friendly PLA', desc: 'Our standard PLA is plant-based and biodegradable. We offset all ABS & resin prints.' },
]

const PROCESS_STEPS = [
  { num: '01', title: 'Choose or Upload', desc: 'Browse our catalogue or upload your own STL/OBJ file.' },
  { num: '02', title: 'Configure & Quote', desc: 'Select material, colour, and scale. Get an instant price estimate.' },
  { num: '03', title: 'We Print', desc: 'Our printers get to work. Track progress in real time.' },
  { num: '04', title: 'Delivered', desc: 'Your finished print, packaged safely and delivered to your door.' },
]

export default function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0)

  const heroImages = [
    'https://images.unsplash.com/photo-1565374390813-5bbf53bc3594?w=1600&q=80',
    'https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1600&q=80',
    'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=1600&q=80',
  ]

  useEffect(() => {
    const timer = setInterval(() => setHeroSlide(v => (v + 1) % heroImages.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* ===== HERO ===== */}
      <section style={{
        position: 'relative',
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Background images */}
        {heroImages.map((src, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              transition: 'opacity 1.2s ease',
              opacity: i === heroSlide ? 1 : 0,
            }}
          >
            <img
              src={src}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(10,10,15,0.9) 0%, rgba(10,10,15,0.5) 60%, rgba(10,10,15,0.8) 100%)',
            }} />
          </div>
        ))}

        {/* Decorative grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 680 }}>
            <div className="section-label" style={{ marginBottom: 'var(--space-5)', animation: 'slideUp 0.6s var(--ease-out) 0.1s both' }}>
              UK-Based 3D Printing Experts
            </div>

            <h1 style={{
              marginBottom: 'var(--space-6)',
              animation: 'slideUp 0.6s var(--ease-out) 0.2s both',
              lineHeight: 1.05,
            }}>
              Bring Your Ideas{' '}
              <span style={{
                color: 'var(--forge)',
                position: 'relative',
                display: 'inline-block',
              }}>
                To Life
                <svg style={{ position: 'absolute', bottom: -4, left: 0, width: '100%', height: 6 }} viewBox="0 0 200 6">
                  <path d="M0 6 Q50 0 100 4 Q150 8 200 2" stroke="var(--forge)" strokeWidth="2.5" fill="none" opacity="0.6" />
                </svg>
              </span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 'var(--space-8)',
              maxWidth: 520,
              animation: 'slideUp 0.6s var(--ease-out) 0.3s both',
            }}>
              Premium 3D printing services. Shop our ready-made collection or upload your own design for a fully bespoke print. Fast UK delivery.
            </p>

            <div style={{
              display: 'flex',
              gap: 'var(--space-4)',
              flexWrap: 'wrap',
              animation: 'slideUp 0.6s var(--ease-out) 0.4s both',
            }}>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/custom" className="btn btn-secondary btn-lg">
                <Upload size={18} /> Upload Design
              </Link>
            </div>

            {/* Trust signals */}
            <div style={{
              display: 'flex',
              gap: 'var(--space-5)',
              marginTop: 'var(--space-8)',
              flexWrap: 'wrap',
              animation: 'slideUp 0.6s var(--ease-out) 0.5s both',
            }}>
              {[
                { icon: <Star size={14} fill="var(--warning)" color="var(--warning)" />, text: '4.9/5 from 2,400+ reviews' },
                { icon: <Shield size={14} />, text: 'Quality guaranteed' },
                { icon: <Truck size={14} />, text: 'Free delivery over £50' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
                  {item.icon}{item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 8,
          zIndex: 1,
        }}>
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroSlide(i)}
              style={{
                width: i === heroSlide ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === heroSlide ? 'var(--forge)' : 'rgba(255,255,255,0.3)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section style={{ background: 'var(--surface-1)', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}>
          {STATS.map((stat, i) => (
            <div key={i} style={{
              padding: 'var(--space-6)',
              textAlign: 'center',
              borderRight: i < STATS.length - 1 ? '1px solid var(--surface-border)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.8rem',
                color: 'var(--forge)',
                marginBottom: 4,
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink-40)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
            <div>
              <div className="section-label">Handpicked for you</div>
              <h2>Featured Products</h2>
            </div>
            <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--forge)', fontWeight: 600, fontSize: '0.9rem' }}>
              View all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid-products">
            {FEATURED.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CUSTOM PRINT CTA ===== */}
      <section style={{ padding: 'var(--space-16) 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--surface-1) 0%, var(--surface-2) 100%)',
            border: '1px solid var(--surface-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-12)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-10)',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative accent */}
            <div style={{
              position: 'absolute',
              top: -60, right: -60,
              width: 240, height: 240,
              background: 'radial-gradient(circle, rgba(255,77,28,0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div>
              <div className="section-label">Custom Printing Service</div>
              <h2 style={{ marginBottom: 'var(--space-5)' }}>
                Have a design?<br />
                <span style={{ color: 'var(--forge)' }}>We'll print it.</span>
              </h2>
              <p style={{ marginBottom: 'var(--space-6)', maxWidth: 400 }}>
                Upload your STL or OBJ file, choose your material and colour, and get an instant price estimate. We handle everything from prototyping to production runs.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                <Link to="/custom" className="btn btn-primary btn-lg">
                  <Upload size={18} /> Start Custom Order
                </Link>
                <Link to="/about#materials" className="btn btn-secondary">
                  View Materials Guide
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              {[
                { label: 'Materials', value: 'PLA, ABS, PETG, Resin, TPU, Nylon' },
                { label: 'File formats', value: 'STL, OBJ, 3MF, STEP' },
                { label: 'Min. resolution', value: '0.05mm layer height' },
                { label: 'Max size', value: '300 × 300 × 400mm' },
              ].map((item, i) => (
                <div key={i} style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-4)',
                }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-40)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--white)' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="page-section" style={{ background: 'var(--surface-1)', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>The Process</div>
            <h2>How It Works</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                {i < PROCESS_STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    top: 28, left: '75%',
                    width: '50%', height: 1,
                    background: 'var(--surface-border)',
                  }} />
                )}
                <div style={{
                  width: 56, height: 56,
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto var(--space-4)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  color: 'var(--forge)',
                  fontSize: '1.1rem',
                }}>
                  {step.num}
                </div>
                <h4 style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-display)' }}>{step.title}</h4>
                <p style={{ fontSize: '0.9rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section className="page-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Why FormForge3D</div>
            <h2>Built for makers, creators &amp; businesses</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-5)' }}>
            {FEATURES.map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="card"
                style={{ padding: 'var(--space-6)', transition: 'border-color 0.2s' }}
              >
                <div style={{
                  width: 48, height: 48,
                  background: 'var(--forge-glow)',
                  border: '1px solid rgba(255,77,28,0.2)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 'var(--space-4)',
                  color: 'var(--forge)',
                }}>
                  <Icon size={22} />
                </div>
                <h4 style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-display)' }}>{title}</h4>
                <p style={{ fontSize: '0.9rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEW ARRIVALS ===== */}
      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
            <div>
              <div className="section-label">Just arrived</div>
              <h2>New Arrivals</h2>
            </div>
            <Link to="/shop?filter=new" style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--forge)', fontWeight: 600, fontSize: '0.9rem' }}>
              View all new <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid-products">
            {PRODUCTS.filter(p => p.new).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section style={{ padding: 'var(--space-16) 0' }}>
        <div className="container">
          <div style={{
            background: 'var(--surface-1)',
            border: '1px solid var(--surface-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-12)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(255,77,28,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <Award size={36} color="var(--forge)" style={{ margin: '0 auto var(--space-4)' }} />
            <h2 style={{ marginBottom: 'var(--space-3)' }}>Get 10% Off Your First Order</h2>
            <p style={{ marginBottom: 'var(--space-6)', maxWidth: 480, margin: '0 auto var(--space-6)' }}>
              Subscribe for exclusive deals, new product launches, and 3D printing tips. Use code <strong style={{ color: 'var(--forge)' }}>FORGE10</strong> at checkout.
            </p>
            <form
              onSubmit={e => e.preventDefault()}
              style={{ display: 'flex', gap: 'var(--space-3)', maxWidth: 420, margin: '0 auto', flexWrap: 'wrap' }}
            >
              <input
                type="email"
                placeholder="your@email.co.uk"
                className="form-input"
                style={{ flex: 1, minWidth: 200 }}
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

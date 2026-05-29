// ============================================
// About Page
// ============================================

import React from 'react'
import { Link } from 'react-router-dom'
import { Recycle, Award, Zap, Users, Shield, Printer, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="page">
      {/* Hero */}
      <section style={{ position: 'relative', padding: 'var(--space-20) 0', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=1600&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.25)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Story</div>
          <h1 style={{ marginBottom: 'var(--space-5)' }}>Crafting the Future,<br />One Layer at a Time</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
            FormForge3D was founded in Manchester in 2019 by a team of engineers and artists who believed that 3D printing should be accessible to everyone — from hobbyists to Fortune 500 companies.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="page-section" id="process">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)', alignItems: 'center' }}>
            <div>
              <div className="section-label">Our Mission</div>
              <h2 style={{ marginBottom: 'var(--space-5)' }}>Democratising Advanced Manufacturing</h2>
              <p style={{ marginBottom: 'var(--space-4)' }}>
                We believe the barrier between imagination and physical reality should be as low as possible. Whether you're a product designer prototyping your first concept, a student building a science project, or a business needing bespoke parts — FormForge3D is here for you.
              </p>
              <p style={{ marginBottom: 'var(--space-6)' }}>
                Our workshop in Manchester houses over 40 professional FDM and resin printers, operated by a team of passionate technicians. We print over 10,000 objects per month and hold a 98% satisfaction rating.
              </p>
              <Link to="/custom" className="btn btn-primary">
                Start Your Project <ArrowRight size={16} />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              {[
                { Icon: Printer, title: '40+ Printers', desc: 'Professional FDM and resin machines running 24/7' },
                { Icon: Users, title: '25,000+ Customers', desc: 'Trusted by makers, designers, and businesses UK-wide' },
                { Icon: Award, title: '98% Satisfaction', desc: 'Consistently rated 5 stars across platforms' },
                { Icon: Recycle, title: 'Eco-Focused', desc: 'Carbon-offset shipping and biodegradable PLA' },
              ].map(({ Icon, title, desc }, i) => (
                <div key={i} className="card" style={{ padding: 'var(--space-5)' }}>
                  <Icon size={24} color="var(--forge)" style={{ marginBottom: 'var(--space-3)' }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>{title}</div>
                  <p style={{ fontSize: '0.82rem' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="page-section" id="materials" style={{ background: 'var(--surface-1)', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Materials</div>
            <h2>Choose the Right Material</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
            {[
              { name: 'PLA', color: '#4CAF50', title: 'Standard PLA', desc: 'Our most popular material. Eco-friendly, easy to print, and available in 30+ colours. Great for decorative items, prototypes, and everyday objects.', uses: ['Home décor', 'Prototypes', 'Education'] },
              { name: 'ABS', color: '#2196F3', title: 'ABS (Acrylonitrile Butadiene Styrene)', desc: 'Strong, heat-resistant, and impact-resistant. Ideal for functional parts, automotive applications, and anything exposed to heat.', uses: ['Mechanical parts', 'Automotive', 'Enclosures'] },
              { name: 'PETG', color: '#9C27B0', title: 'PETG', desc: 'The best of both worlds — tougher than PLA with better temperature resistance. Also available in food-safe variants.', uses: ['Food containers', 'Outdoor use', 'Medical tools'] },
              { name: 'Resin', color: '#FF9800', title: 'UV Resin', desc: 'Ultra-high detail with surface finishes rivalling injection moulding. Ideal for jewellery, miniatures, and anything requiring extreme precision.', uses: ['Jewellery', 'Miniatures', 'Dental models'] },
              { name: 'TPU', color: '#F44336', title: 'TPU (Flexible)', desc: 'Rubber-like material that bends and flexes. Great for phone cases, gaskets, grips, and anything requiring shock absorption.', uses: ['Phone cases', 'Gaskets', 'Wearables'] },
              { name: 'Nylon', color: '#607D8B', title: 'Nylon (PA12)', desc: 'Professional-grade material with excellent strength-to-weight ratio. Used in engineering, aerospace, and professional prototyping.', uses: ['Engineering', 'Aerospace', 'Gears'] },
            ].map(mat => (
              <div key={mat.name} className="card" style={{ padding: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-3)' }}>
                  <div style={{ width: 14, height: 14, borderRadius: 3, background: mat.color }} />
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{mat.title}</h4>
                </div>
                <p style={{ fontSize: '0.88rem', marginBottom: 'var(--space-4)' }}>{mat.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {mat.uses.map(use => <span key={use} className="badge badge-neutral">{use}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section" id="faq">
        <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>FAQ</div>
            <h2>Common Questions</h2>
          </div>
          {[
            { q: 'How long does printing take?', a: 'Standard orders ship within 3–5 working days. Express orders (selected at checkout) ship within 1–2 working days. Very large or complex custom orders may take up to 7–10 working days.' },
            { q: 'What file formats do you accept for custom prints?', a: 'We accept STL, OBJ, 3MF, STEP, and STP files. Maximum file size is 50MB per upload. If your file is larger, please email us directly.' },
            { q: 'Can you print in multiple colours?', a: 'Currently we print in a single colour per object. For multi-colour prints, we can print separate parts in different colours for you to assemble.' },
            { q: 'Do you offer refunds or reprints?', a: 'Yes! If your print doesn\'t meet our quality standards or arrives damaged, we\'ll reprint it free of charge. Contact us within 14 days of delivery.' },
            { q: 'How is the price calculated for custom prints?', a: 'Custom print pricing is based on material volume (cm³), material type, complexity, infill percentage, and any post-processing (sanding, painting). You\'ll get an instant estimate when you upload your file.' },
          ].map((item, i) => (
            <FaqItem key={i} question={item.q} answer={item.a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'var(--space-16) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: 'var(--space-4)' }}>Ready to Start Printing?</h2>
          <p style={{ marginBottom: 'var(--space-6)', maxWidth: 480, margin: '0 auto var(--space-6)' }}>
            Browse our catalogue or upload your own design today.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/shop" className="btn btn-primary btn-lg">Browse Products</Link>
            <Link to="/custom" className="btn btn-secondary btn-lg">Upload Design</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = React.useState(false)
  return (
    <div style={{
      border: '1px solid var(--surface-border)',
      borderRadius: 'var(--radius-lg)',
      marginBottom: 'var(--space-3)',
      overflow: 'hidden',
      transition: 'border-color 0.2s',
    }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', textAlign: 'left',
          padding: 'var(--space-5)',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: 'var(--space-4)',
          color: 'var(--white)',
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: '0.95rem',
        }}
      >
        {question}
        <span style={{
          color: 'var(--forge)',
          fontSize: '1.2rem',
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
          transition: 'transform 0.2s',
          flexShrink: 0,
        }}>+</span>
      </button>
      {open && (
        <div style={{
          padding: '0 var(--space-5) var(--space-5)',
          color: 'var(--ink-20)',
          fontSize: '0.9rem',
          lineHeight: 1.8,
          animation: 'slideUp 0.2s var(--ease-out)',
        }}>
          {answer}
        </div>
      )}
    </div>
  )
}

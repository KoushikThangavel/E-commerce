import React from 'react'
import { Link } from 'react-router-dom'
import { Printer, Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--surface-1)',
      borderTop: '1px solid var(--surface-border)',
      marginTop: 'auto',
    }}>
      {/* Main footer */}
      <div className="container" style={{ padding: 'var(--space-16) var(--space-6)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-10)',
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-4)' }}>
              <div style={{
                width: 36, height: 36,
                background: 'var(--forge)',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Printer size={20} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem' }}>
                FormForge<span style={{ color: 'var(--forge)' }}>3D</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 'var(--space-5)' }}>
              Professional 3D printing services across the UK. From rapid prototyping to bespoke home décor, we bring your ideas to life.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              {[
                { Icon: Twitter, href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Linkedin, href: '#' },
                { Icon: Youtube, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} style={{
                  width: 36, height: 36,
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--ink-40)',
                  transition: 'all 0.2s',
                }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 'var(--space-4)', color: 'var(--white)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Shop
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {[
                { to: '/shop', label: 'All Products' },
                { to: '/shop?category=home-decor', label: 'Home Décor' },
                { to: '/shop?category=tech', label: 'Tech Accessories' },
                { to: '/shop?category=art', label: 'Art & Sculpture' },
                { to: '/custom', label: 'Custom Prints' },
              ].map(link => (
                <Link key={link.to} to={link.to} style={{ fontSize: '0.9rem', color: 'var(--ink-40)', transition: 'color 0.2s' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 'var(--space-4)', color: 'var(--white)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Company
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {[
                { to: '/about', label: 'About Us' },
                { to: '/about#process', label: 'Our Process' },
                { to: '/about#materials', label: 'Materials Guide' },
                { to: '/about#sustainability', label: 'Sustainability' },
              ].map(link => (
                <Link key={link.to} to={link.to} style={{ fontSize: '0.9rem', color: 'var(--ink-40)', transition: 'color 0.2s' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 'var(--space-4)', color: 'var(--white)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Support
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {[
                { to: '/orders', label: 'Track Order' },
                { to: '/about#faq', label: 'FAQs' },
                { to: '/about#returns', label: 'Returns Policy' },
                { to: '/about#shipping', label: 'Shipping Info' },
              ].map(link => (
                <Link key={link.to} to={link.to} style={{ fontSize: '0.9rem', color: 'var(--ink-40)', transition: 'color 0.2s' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 'var(--space-4)', color: 'var(--white)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-2)', fontSize: '0.9rem', color: 'var(--ink-40)' }}>
                <Mail size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>hello@formforge3d.co.uk</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', fontSize: '0.9rem', color: 'var(--ink-40)' }}>
                <Phone size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>0800 123 4567</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', fontSize: '0.9rem', color: 'var(--ink-40)' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Unit 12, Innovation Park<br />Manchester, M1 5QA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--surface-border)', padding: 'var(--space-4) 0' }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-3)',
          fontSize: '0.8rem',
          color: 'var(--ink-60)',
        }}>
          <span>© {new Date().getFullYear()} FormForge3D Ltd. All rights reserved. VAT Reg: GB 123 4567 89</span>
          <div style={{ display: 'flex', gap: 'var(--space-5)' }}>
            <Link to="/privacy" style={{ color: 'var(--ink-60)' }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: 'var(--ink-60)' }}>Terms of Service</Link>
            <Link to="/cookies" style={{ color: 'var(--ink-60)' }}>Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

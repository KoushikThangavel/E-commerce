import React from 'react'
import { Link } from 'react-router-dom'

export default function PrivacyPage() {
  return (
    <main className="page">
      <div className="container" style={{ maxWidth: 800, padding: 'var(--space-16) var(--space-6)' }}>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span className="separator">›</span>
          <span className="current">Privacy Policy</span>
        </div>

        <h1 style={{ marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ color: 'var(--ink-40)', marginBottom: 'var(--space-10)' }}>
          Last updated: 1 January 2025 · FormForge3D Ltd
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>1. Who We Are</h2>
            <p>FormForge3D Ltd is the data controller for the personal information we collect through this website. We are committed to protecting your privacy in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>2. What Data We Collect</h2>
            <p style={{ marginBottom: 12 }}>We collect the following types of personal data:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Account information:</strong> First name, last name, email address, password (stored encrypted)</li>
              <li><strong style={{ color: 'var(--white)' }}>Order information:</strong> Delivery address, phone number, order history</li>
              <li><strong style={{ color: 'var(--white)' }}>Payment information:</strong> Card details are processed by Stripe and are never stored on our servers</li>
              <li><strong style={{ color: 'var(--white)' }}>Custom print files:</strong> 3D model files you upload for custom orders</li>
              <li><strong style={{ color: 'var(--white)' }}>Usage data:</strong> Pages visited, browser type, IP address (via cookies)</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>3. How We Use Your Data</h2>
            <p style={{ marginBottom: 12 }}>We use your personal data to:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li>Process and fulfil your orders</li>
              <li>Send order confirmation and shipping notifications</li>
              <li>Manage your account and provide customer support</li>
              <li>Send marketing emails (only with your explicit consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with our legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>4. Legal Basis for Processing</h2>
            <p style={{ marginBottom: 12 }}>We process your data under the following legal bases:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Contract:</strong> To fulfil your orders and manage your account</li>
              <li><strong style={{ color: 'var(--white)' }}>Legitimate interests:</strong> To improve our services and prevent fraud</li>
              <li><strong style={{ color: 'var(--white)' }}>Consent:</strong> For marketing communications and non-essential cookies</li>
              <li><strong style={{ color: 'var(--white)' }}>Legal obligation:</strong> For VAT records and compliance</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>5. Who We Share Data With</h2>
            <p style={{ marginBottom: 12 }}>We share your data only with trusted third parties who help us operate our business:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Stripe:</strong> Payment processing (they have their own privacy policy)</li>
              <li><strong style={{ color: 'var(--white)' }}>Delivery couriers:</strong> Your name and address to deliver orders</li>
              <li><strong style={{ color: 'var(--white)' }}>Email providers:</strong> To send you transactional emails</li>
            </ul>
            <p style={{ marginTop: 12 }}>We never sell your personal data to third parties.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>6. How Long We Keep Your Data</h2>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Account data:</strong> Until you delete your account</li>
              <li><strong style={{ color: 'var(--white)' }}>Order records:</strong> 7 years (required for UK tax law)</li>
              <li><strong style={{ color: 'var(--white)' }}>Custom print files:</strong> 90 days after order completion, then deleted</li>
              <li><strong style={{ color: 'var(--white)' }}>Marketing consent:</strong> Until you unsubscribe</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>7. Your Rights (UK GDPR)</h2>
            <p style={{ marginBottom: 12 }}>Under UK data protection law, you have the right to:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Access</strong> — Request a copy of the data we hold about you</li>
              <li><strong style={{ color: 'var(--white)' }}>Rectification</strong> — Ask us to correct inaccurate data</li>
              <li><strong style={{ color: 'var(--white)' }}>Erasure</strong> — Ask us to delete your data ("right to be forgotten")</li>
              <li><strong style={{ color: 'var(--white)' }}>Restriction</strong> — Ask us to limit how we use your data</li>
              <li><strong style={{ color: 'var(--white)' }}>Portability</strong> — Receive your data in a machine-readable format</li>
              <li><strong style={{ color: 'var(--white)' }}>Object</strong> — Object to processing based on legitimate interests</li>
            </ul>
            <p style={{ marginTop: 12 }}>To exercise any of these rights, email us at hello@formforge3d.co.uk. We will respond within 30 days.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>8. Cookies</h2>
            <p style={{ marginBottom: 12 }}>We use cookies to keep you logged in, remember your cart, and analyse how our website is used. You can control cookies through your browser settings.</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Essential cookies:</strong> Required for the site to function (cart, login)</li>
              <li><strong style={{ color: 'var(--white)' }}>Analytics cookies:</strong> Help us understand how visitors use our site</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>9. Security</h2>
            <p>We use industry-standard security measures including SSL/TLS encryption, secure password hashing, and regular security audits. Payment data is handled entirely by Stripe and never touches our servers.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>10. Complaints</h2>
            <p>If you are unhappy with how we handle your data, you have the right to complain to the UK Information Commissioner's Office (ICO) at <strong style={{ color: 'var(--white)' }}>ico.org.uk</strong> or call their helpline on 0303 123 1113.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>11. Contact Our Data Controller</h2>
            <div style={{ padding: 'var(--space-5)', background: 'var(--surface-1)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-lg)', fontSize: '0.9rem', color: 'var(--ink-20)', lineHeight: 2 }}>
              <strong style={{ color: 'var(--white)' }}>FormForge3D Ltd</strong><br />
              Unit 12, Innovation Park, Manchester, M1 5QA<br />
              Email: hello@formforge3d.co.uk<br />
              Phone: 0800 123 4567
            </div>
          </section>

        </div>
      </div>
    </main>
  )
}
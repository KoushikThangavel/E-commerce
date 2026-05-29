import React from 'react'
import { Link } from 'react-router-dom'

export default function TermsPage() {
  return (
    <main className="page">
      <div className="container" style={{ maxWidth: 800, padding: 'var(--space-16) var(--space-6)' }}>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span className="separator">›</span>
          <span className="current">Terms of Service</span>
        </div>

        <h1 style={{ marginBottom: 8 }}>Terms of Service</h1>
        <p style={{ color: 'var(--ink-40)', marginBottom: 'var(--space-10)' }}>
          Last updated: 1 January 2025 · FormForge3D Ltd
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>1. About Us</h2>
            <p>FormForge3D Ltd ("we", "us", "our") is a company registered in England and Wales. We operate the website formforge3d.co.uk and provide 3D printing products and custom printing services to customers across the United Kingdom.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>2. Acceptance of Terms</h2>
            <p>By accessing our website, creating an account, or placing an order, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use our services.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>3. Products & Custom Printing</h2>
            <p style={{ marginBottom: 12 }}>All products listed on our website are subject to availability. We reserve the right to discontinue any product at any time.</p>
            <p style={{ marginBottom: 12 }}>For custom 3D printing orders, you are responsible for ensuring that:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li>You own or have the legal right to print the design you upload</li>
              <li>Your design does not infringe any third-party intellectual property rights</li>
              <li>Your design does not violate any applicable laws or regulations</li>
              <li>The uploaded file is in a supported format (STL, OBJ, 3MF, STEP)</li>
            </ul>
            <p style={{ marginTop: 12 }}>We reserve the right to refuse any custom print request at our sole discretion, including but not limited to designs that are offensive, illegal, or technically unprintable.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>4. Pricing & Payment</h2>
            <p style={{ marginBottom: 12 }}>All prices are displayed in British Pounds Sterling (£) and are inclusive of VAT at the applicable UK rate (currently 20%) unless stated otherwise.</p>
            <p style={{ marginBottom: 12 }}>We accept payment by major credit and debit cards processed securely via Stripe. Payment is taken in full at the time of ordering.</p>
            <p>We reserve the right to change prices at any time. The price applicable to your order is the price shown at the time you place your order.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>5. Delivery</h2>
            <p style={{ marginBottom: 12 }}>We deliver to addresses within the United Kingdom only. Estimated delivery times are:</p>
            <ul style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--ink-20)' }}>
              <li><strong style={{ color: 'var(--white)' }}>Standard delivery:</strong> 3–5 working days — £4.99 (free on orders over £50)</li>
              <li><strong style={{ color: 'var(--white)' }}>Express delivery:</strong> 1–2 working days — £9.99</li>
            </ul>
            <p style={{ marginTop: 12 }}>Delivery times are estimates only and may vary during busy periods. We are not liable for delays caused by third-party couriers or events outside our reasonable control.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>6. Returns & Refunds</h2>
            <p style={{ marginBottom: 12 }}>Under the UK Consumer Contracts Regulations 2013, you have the right to cancel standard (non-custom) orders within 14 days of receiving your goods without giving a reason.</p>
            <p style={{ marginBottom: 12 }}>Please note that <strong style={{ color: 'var(--white)' }}>custom 3D printed items are exempt</strong> from the 14-day return right as they are made to your personal specification, unless the item is faulty or not as described.</p>
            <p>If your order arrives damaged or faulty, please contact us within 48 hours of delivery at hello@formforge3d.co.uk with photographs and we will arrange a replacement or full refund.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>7. Intellectual Property</h2>
            <p>All content on this website — including logos, images, text, designs, and product descriptions — is the intellectual property of FormForge3D Ltd and may not be copied, reproduced, or distributed without our prior written permission.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>8. Limitation of Liability</h2>
            <p>To the fullest extent permitted by law, FormForge3D Ltd shall not be liable for any indirect, incidental, or consequential loss arising from the use of our products or services. Our total liability to you shall not exceed the value of your order.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>9. Governing Law</h2>
            <p>These Terms of Service are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-3)' }}>10. Contact Us</h2>
            <p>If you have any questions about these terms, please contact us:</p>
            <div style={{ marginTop: 12, padding: 'var(--space-5)', background: 'var(--surface-1)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-lg)', fontSize: '0.9rem', color: 'var(--ink-20)', lineHeight: 2 }}>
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
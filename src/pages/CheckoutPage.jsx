// ============================================
// Checkout Page – multi-step with Stripe
// ============================================

import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Lock, ChevronRight, ArrowLeft, Check, AlertCircle, CreditCard, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { useToast } from '../context/ToastContext'
import { formatPrice, validatePostcode, validateEmail } from '../utils/helpers'

const STEPS = ['Details', 'Shipping', 'Payment', 'Confirm']

// Mock Stripe payment (no real key needed for demo)
// In production: loadStripe(process.env.VITE_STRIPE_PUBLIC_KEY)
function MockStripePayment({ onSuccess, onError, total, loading, setLoading }) {
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [nameOnCard, setNameOnCard] = useState('')
  const [errors, setErrors] = useState({})

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  const validate = () => {
    const e = {}
    if (!nameOnCard.trim()) e.nameOnCard = 'Name required'
    if (cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a valid 16-digit card number'
    if (!expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'Use MM/YY format'
    if (cvc.length < 3) e.cvc = 'Enter 3 or 4 digit CVC'
    return e
  }

  const handlePay = async () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setLoading(true)
    // Simulate Stripe processing
    await new Promise(r => setTimeout(r, 2000))

    // Mock: card ending in 0002 = failure, all others = success
    if (cardNumber.replace(/\s/g, '').endsWith('0002')) {
      onError('Your card was declined. Please try a different card.')
    } else {
      onSuccess({
        paymentIntentId: `pi_${Math.random().toString(36).slice(2)}`,
        last4: cardNumber.replace(/\s/g, '').slice(-4),
        brand: 'Visa',
      })
    }
    setLoading(false)
  }

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a30 0%, #0f0f20 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-5)',
        marginBottom: 'var(--space-5)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Lock size={14} color="var(--success)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Secured by Stripe</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['VISA', 'MC', 'AMEX'].map(b => (
              <span key={b} style={{ fontSize: '0.65rem', fontWeight: 700, background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: 3, color: 'rgba(255,255,255,0.7)' }}>
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
          <label className="form-label">Name on Card</label>
          <input
            value={nameOnCard}
            onChange={e => setNameOnCard(e.target.value)}
            placeholder="John Smith"
            className={`form-input ${errors.nameOnCard ? 'error' : ''}`}
          />
          {errors.nameOnCard && <span className="form-error"><AlertCircle size={12} /> {errors.nameOnCard}</span>}
        </div>

        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
          <label className="form-label">Card Number</label>
          <div style={{ position: 'relative' }}>
            <input
              value={cardNumber}
              onChange={e => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              className={`form-input ${errors.cardNumber ? 'error' : ''}`}
              style={{ paddingRight: 44 }}
              maxLength={19}
            />
            <CreditCard size={18} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)' }} />
          </div>
          {errors.cardNumber && <span className="form-error"><AlertCircle size={12} /> {errors.cardNumber}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Expiry Date</label>
            <input
              value={expiry}
              onChange={e => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM/YY"
              className={`form-input ${errors.expiry ? 'error' : ''}`}
              maxLength={5}
            />
            {errors.expiry && <span className="form-error"><AlertCircle size={12} /> {errors.expiry}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">CVC</label>
            <input
              value={cvc}
              onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="123"
              className={`form-input ${errors.cvc ? 'error' : ''}`}
              maxLength={4}
            />
            {errors.cvc && <span className="form-error"><AlertCircle size={12} /> {errors.cvc}</span>}
          </div>
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginBottom: 'var(--space-4)', textAlign: 'center' }}>
        💡 Test: use any card number. End in 0002 to test a decline.
      </p>

      <button
        onClick={handlePay}
        disabled={loading}
        className="btn btn-primary btn-lg"
        style={{ width: '100%', justifyContent: 'center' }}
      >
        {loading ? (
          <><span className="spinner" style={{ width: 18, height: 18 }} /> Processing Payment…</>
        ) : (
          <><Lock size={16} /> Pay {formatPrice(total)} Securely</>
        )}
      </button>
    </div>
  )
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, subtotal, couponDiscount, shippingCost, vatAmount, total, shippingMethod, coupon, clearCart } = useCart()
  const { createOrder } = useOrders()
  const { toast } = useToast()

  const [step, setStep] = useState(0)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [paymentError, setPaymentError] = useState('')

  const [details, setDetails] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: '',
  })
  const [address, setAddress] = useState({
    line1: user?.address?.line1 || '',
    line2: user?.address?.line2 || '',
    city: user?.address?.city || '',
    county: user?.address?.county || '',
    postcode: user?.address?.postcode || '',
    country: 'United Kingdom',
  })
  const [detailErrors, setDetailErrors] = useState({})
  const [addressErrors, setAddressErrors] = useState({})

  if (items.length === 0) {
    return (
      <main className="page">
        <div className="container" style={{ padding: 'var(--space-20)', textAlign: 'center' }}>
          <h2>Your cart is empty</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: 'var(--space-5)' }}>Back to Shop</Link>
        </div>
      </main>
    )
  }

  const validateDetails = () => {
    const e = {}
    if (!details.firstName.trim()) e.firstName = 'Required'
    if (!details.lastName.trim()) e.lastName = 'Required'
    if (!validateEmail(details.email)) e.email = 'Invalid email address'
    if (!details.phone.trim() || details.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid UK phone number'
    setDetailErrors(e)
    return Object.keys(e).length === 0
  }

  const validateAddress = () => {
    const e = {}
    if (!address.line1.trim()) e.line1 = 'Address line 1 required'
    if (!address.city.trim()) e.city = 'Town/City required'
    if (!validatePostcode(address.postcode)) e.postcode = 'Enter a valid UK postcode (e.g. M1 5QA)'
    setAddressErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNextStep = () => {
    if (step === 0 && !validateDetails()) return
    if (step === 1 && !validateAddress()) return
    setStep(s => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePaymentSuccess = (paymentResult) => {
    const order = createOrder({
      userId: user?.id || 'guest',
      userEmail: details.email,
      userName: `${details.firstName} ${details.lastName}`,
      items: [...items],
      address: { ...address },
      details: { ...details },
      subtotal,
      couponDiscount,
      coupon: coupon?.code || null,
      shippingCost,
      vatAmount,
      total,
      shippingMethod,
      payment: paymentResult,
    })

    clearCart()
    toast.success('Order placed successfully!')
    navigate(`/order-success/${order.id}`)
  }

  const handlePaymentError = (message) => {
    setPaymentError(message)
    toast.error(message)
  }

  const inputRow = (fields) => (
    <div style={{ display: 'grid', gridTemplateColumns: fields.map(() => '1fr').join(' '), gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
      {fields.map(({ label, key, placeholder, type = 'text', stateObj, setStateObj, errors, half }) => (
        <div key={key} className="form-group" style={half ? { gridColumn: 'span 2' } : {}}>
          <label className="form-label">{label}</label>
          <input
            type={type}
            value={stateObj[key]}
            onChange={e => setStateObj(prev => ({ ...prev, [key]: e.target.value }))}
            placeholder={placeholder}
            className={`form-input ${errors[key] ? 'error' : ''}`}
          />
          {errors[key] && <span className="form-error"><AlertCircle size={12} /> {errors[key]}</span>}
        </div>
      ))}
    </div>
  )

  return (
    <main className="page">
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--surface-border)', padding: 'var(--space-6) 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <h1 style={{ fontSize: '1.8rem' }}>Checkout</h1>
            {/* Step indicators */}
            <div className="steps hide-mobile">
              {STEPS.map((label, i) => (
                <React.Fragment key={i}>
                  <div className={`step ${i < step ? 'done' : i === step ? 'active' : 'pending'}`}>
                    <div className="step-num">
                      {i < step ? <Check size={14} /> : i + 1}
                    </div>
                    <span className="step-label">{label}</span>
                  </div>
                  {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-8)', alignItems: 'flex-start' }}>

          {/* Left: Steps */}
          <div>
            {/* Back button */}
            {step > 0 && (
              <button
                onClick={() => setStep(s => s - 1)}
                className="btn-ghost"
                style={{ marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-40)' }}
              >
                <ArrowLeft size={16} /> Back
              </button>
            )}

            {/* STEP 0: Contact Details */}
            {step === 0 && (
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h2 style={{ marginBottom: 'var(--space-6)', fontSize: '1.4rem' }}>Contact Details</h2>
                {!user && (
                  <div style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--surface-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-4)',
                    marginBottom: 'var(--space-5)',
                    fontSize: '0.9rem',
                    color: 'var(--ink-40)',
                  }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--forge)' }}>Sign in</Link> to checkout faster.
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  {[
                    { label: 'First Name', key: 'firstName', placeholder: 'John' },
                    { label: 'Last Name', key: 'lastName', placeholder: 'Smith' },
                  ].map(({ label, key, placeholder }) => (
                    <div key={key} className="form-group">
                      <label className="form-label">{label}</label>
                      <input
                        value={details[key]}
                        onChange={e => setDetails(p => ({ ...p, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className={`form-input ${detailErrors[key] ? 'error' : ''}`}
                      />
                      {detailErrors[key] && <span className="form-error"><AlertCircle size={12} /> {detailErrors[key]}</span>}
                    </div>
                  ))}
                </div>

                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    value={details.email}
                    onChange={e => setDetails(p => ({ ...p, email: e.target.value }))}
                    placeholder="john@example.co.uk"
                    className={`form-input ${detailErrors.email ? 'error' : ''}`}
                  />
                  {detailErrors.email && <span className="form-error"><AlertCircle size={12} /> {detailErrors.email}</span>}
                  <span className="form-hint">Your order confirmation will be sent here</span>
                </div>

                <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    value={details.phone}
                    onChange={e => setDetails(p => ({ ...p, phone: e.target.value }))}
                    placeholder="07700 900123"
                    className={`form-input ${detailErrors.phone ? 'error' : ''}`}
                  />
                  {detailErrors.phone && <span className="form-error"><AlertCircle size={12} /> {detailErrors.phone}</span>}
                  <span className="form-hint">For delivery updates only</span>
                </div>

                <button onClick={handleNextStep} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                  Continue to Shipping <ChevronRight size={16} />
                </button>
              </div>
            )}

            {/* STEP 1: Shipping Address */}
            {step === 1 && (
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h2 style={{ marginBottom: 'var(--space-6)', fontSize: '1.4rem' }}>Delivery Address</h2>

                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label">Address Line 1</label>
                  <input
                    value={address.line1}
                    onChange={e => setAddress(p => ({ ...p, line1: e.target.value }))}
                    placeholder="123 High Street"
                    className={`form-input ${addressErrors.line1 ? 'error' : ''}`}
                  />
                  {addressErrors.line1 && <span className="form-error"><AlertCircle size={12} /> {addressErrors.line1}</span>}
                </div>

                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label">Address Line 2 <span style={{ color: 'var(--ink-60)', fontWeight: 400 }}>(optional)</span></label>
                  <input
                    value={address.line2}
                    onChange={e => setAddress(p => ({ ...p, line2: e.target.value }))}
                    placeholder="Flat 4, Apartment B"
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  {[
                    { label: 'Town / City', key: 'city', placeholder: 'Manchester' },
                    { label: 'County', key: 'county', placeholder: 'Greater Manchester' },
                  ].map(({ label, key, placeholder }) => (
                    <div key={key} className="form-group">
                      <label className="form-label">{label}</label>
                      <input
                        value={address[key]}
                        onChange={e => setAddress(p => ({ ...p, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className={`form-input ${addressErrors[key] ? 'error' : ''}`}
                      />
                      {addressErrors[key] && <span className="form-error"><AlertCircle size={12} /> {addressErrors[key]}</span>}
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                  <div className="form-group">
                    <label className="form-label">Postcode</label>
                    <input
                      value={address.postcode}
                      onChange={e => setAddress(p => ({ ...p, postcode: e.target.value.toUpperCase() }))}
                      placeholder="M1 5QA"
                      className={`form-input ${addressErrors.postcode ? 'error' : ''}`}
                    />
                    {addressErrors.postcode && <span className="form-error"><AlertCircle size={12} /> {addressErrors.postcode}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Country</label>
                    <select value={address.country} onChange={e => setAddress(p => ({ ...p, country: e.target.value }))} className="form-input">
                      <option>United Kingdom</option>
                      <option>Republic of Ireland</option>
                    </select>
                  </div>
                </div>

                {/* Shipping summary */}
                <div style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-4)',
                  marginBottom: 'var(--space-5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}>
                  <Truck size={20} color="var(--forge)" />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {shippingMethod === 'express' ? 'Express Delivery (1–2 days)' : 'Standard Delivery (3–5 days)'}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-40)' }}>
                      {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                    </div>
                  </div>
                </div>

                <button onClick={handleNextStep} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                  Continue to Payment <ChevronRight size={16} />
                </button>
              </div>
            )}

            {/* STEP 2: Payment */}
            {step === 2 && (
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h2 style={{ marginBottom: 'var(--space-6)', fontSize: '1.4rem' }}>Payment</h2>

                {paymentError && (
                  <div style={{
                    background: 'rgba(255,59,92,0.1)',
                    border: '1px solid rgba(255,59,92,0.3)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-4)',
                    marginBottom: 'var(--space-5)',
                    display: 'flex',
                    gap: 10,
                    color: 'var(--error)',
                    fontSize: '0.9rem',
                  }}>
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    {paymentError}
                  </div>
                )}

                <MockStripePayment
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  total={total}
                  loading={paymentLoading}
                  setLoading={setPaymentLoading}
                />
              </div>
            )}
          </div>

          {/* Right: Order summary */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 16px)' }}>
            <div className="card" style={{ padding: 'var(--space-5)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
                Order Summary ({items.length} items)
              </h3>

              {/* Items */}
              <div style={{ maxHeight: 280, overflowY: 'auto', marginBottom: 'var(--space-4)' }}>
                {items.map(item => (
                  <div key={item.cartId} style={{
                    display: 'flex',
                    gap: 10,
                    padding: 'var(--space-3) 0',
                    borderBottom: '1px solid var(--surface-border)',
                  }}>
                    <div style={{
                      width: 48, height: 48,
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      background: 'var(--surface-2)',
                      flexShrink: 0,
                    }}>
                      {item.image && <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--white)', lineHeight: 1.3 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-40)' }}>Qty: {item.quantity}</div>
                    </div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--white)' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ink-40)' }}>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--success)' }}>Discount</span>
                    <span style={{ color: 'var(--success)' }}>–{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ink-40)' }}>Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ink-40)' }}>VAT (20%)</span>
                  <span>{formatPrice(vatAmount)}</span>
                </div>
                <hr className="divider" style={{ margin: '6px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--forge)' }}>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Delivery address (shown after step 1) */}
              {step >= 2 && address.line1 && (
                <div style={{
                  marginTop: 'var(--space-4)',
                  padding: 'var(--space-3)',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  color: 'var(--ink-40)',
                }}>
                  <div style={{ fontWeight: 600, color: 'var(--ink-20)', marginBottom: 4 }}>Delivering to:</div>
                  <div>{details.firstName} {details.lastName}</div>
                  <div>{address.line1}</div>
                  {address.line2 && <div>{address.line2}</div>}
                  <div>{address.city}, {address.postcode}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

// ============================================
// Auth Pages – Login / Register / Reset
// ============================================

import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, Printer, ArrowLeft, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail } from '../utils/helpers'

function PasswordField({ value, onChange, placeholder = 'Password', label = 'Password', error, id }) {
  const [show, setShow] = useState(false)
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <div style={{ position: 'relative' }}>
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input ${error ? 'error' : ''}`}
          style={{ paddingRight: 44 }}
        />
        <button
          type="button"
          onClick={() => setShow(v => !v)}
          style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)',
          }}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <span className="form-error"><AlertCircle size={12} /> {error}</span>}
    </div>
  )
}

const AuthLayout = ({ children, title, subtitle }) => (
  <main className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 'var(--space-6)' }}>
    <div style={{
      width: '100%',
      maxWidth: 440,
      animation: 'slideUp 0.5s var(--ease-out)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)', textDecoration: 'none' }}>
          <div style={{ width: 40, height: 40, background: 'var(--forge)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Printer size={22} color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem' }}>
            FormForge<span style={{ color: 'var(--forge)' }}>3D</span>
          </span>
        </Link>
        <h1 style={{ fontSize: '1.8rem', marginBottom: 'var(--space-2)' }}>{title}</h1>
        <p style={{ color: 'var(--ink-40)', fontSize: '0.9rem' }}>{subtitle}</p>
      </div>

      <div className="card" style={{ padding: 'var(--space-8)' }}>
        {children}
      </div>
    </div>
  </main>
)

// ===== LOGIN =====
export function LoginPage() {
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!validateEmail(email)) e.email = 'Enter a valid email address'
    if (!password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const user = await login({ email, password })
      toast.success(`Welcome back, ${user.firstName}!`)
      navigate(user.isAdmin ? '/admin' : from, { replace: true })
    } catch (e) {
      setErrors({ form: e.message })
    }
    setLoading(false)
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your FormForge3D account">
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && (
          <div style={{ background: 'rgba(255,59,92,0.1)', border: '1px solid rgba(255,59,92,0.3)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3) var(--space-4)', marginBottom: 'var(--space-5)', display: 'flex', gap: 8, color: 'var(--error)', fontSize: '0.88rem' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} /> {errors.form}
          </div>
        )}

        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
          <label className="form-label" htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="john@example.co.uk"
            className={`form-input ${errors.email ? 'error' : ''}`}
            autoComplete="email"
          />
          {errors.email && <span className="form-error"><AlertCircle size={12} /> {errors.email}</span>}
        </div>

        <div style={{ marginBottom: 'var(--space-2)' }}>
          <PasswordField
            id="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Your password"
            error={errors.password}
          />
        </div>

        <div style={{ textAlign: 'right', marginBottom: 'var(--space-6)' }}>
          <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--forge)' }}>Forgot password?</Link>
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Signing in…</> : 'Sign In'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-5)', fontSize: '0.9rem', color: 'var(--ink-40)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--forge)', fontWeight: 600 }}>Create one</Link>
        </div>

        <hr className="divider" />
        <p style={{ fontSize: '0.78rem', textAlign: 'center', color: 'var(--ink-60)' }}>
          Admin: admin@formforge3d.co.uk / admin123
        </p>
      </form>
    </AuthLayout>
  )
}


// ===== REGISTER =====
export function RegisterPage() {
  const { register } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const update = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const passwordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: '' }
    let score = 0
    if (pwd.length >= 8) score++
    if (/[A-Z]/.test(pwd)) score++
    if (/[0-9]/.test(pwd)) score++
    if (/[^A-Za-z0-9]/.test(pwd)) score++
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
    const colors = ['', 'var(--error)', 'var(--warning)', 'var(--electric)', 'var(--success)']
    return { score, label: labels[score], color: colors[score] }
  }

  const strength = passwordStrength(form.password)

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'First name required'
    if (!form.lastName.trim()) e.lastName = 'Last name required'
    if (!validateEmail(form.email)) e.email = 'Enter a valid email address'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    if (!agreed) e.agreed = 'Please accept the terms to continue'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const user = await register(form)
      toast.success(`Welcome to FormForge3D, ${user.firstName}!`)
      navigate('/')
    } catch (e) {
      setErrors({ form: e.message })
    }
    setLoading(false)
  }

  return (
    <AuthLayout title="Create account" subtitle="Join thousands of creators using FormForge3D">
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && (
          <div style={{ background: 'rgba(255,59,92,0.1)', border: '1px solid rgba(255,59,92,0.3)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3) var(--space-4)', marginBottom: 'var(--space-5)', display: 'flex', gap: 8, color: 'var(--error)', fontSize: '0.88rem' }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} /> {errors.form}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
          {[
            { key: 'firstName', label: 'First Name', placeholder: 'John', auto: 'given-name' },
            { key: 'lastName', label: 'Last Name', placeholder: 'Smith', auto: 'family-name' },
          ].map(({ key, label, placeholder, auto }) => (
            <div key={key} className="form-group">
              <label className="form-label">{label}</label>
              <input
                value={form[key]}
                onChange={update(key)}
                placeholder={placeholder}
                autoComplete={auto}
                className={`form-input ${errors[key] ? 'error' : ''}`}
              />
              {errors[key] && <span className="form-error"><AlertCircle size={12} /> {errors[key]}</span>}
            </div>
          ))}
        </div>

        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
          <label className="form-label">Email Address</label>
          <input
            type="email"
            value={form.email}
            onChange={update('email')}
            placeholder="john@example.co.uk"
            autoComplete="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
          />
          {errors.email && <span className="form-error"><AlertCircle size={12} /> {errors.email}</span>}
        </div>

        <div style={{ marginBottom: 'var(--space-4)' }}>
          <PasswordField
            id="password"
            label="Password"
            value={form.password}
            onChange={update('password')}
            placeholder="Create a strong password"
            error={errors.password}
          />
          {form.password && (
            <div style={{ marginTop: 8 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{
                    height: 4, flex: 1, borderRadius: 2,
                    background: i <= strength.score ? strength.color : 'var(--surface-3)',
                    transition: 'background 0.3s',
                  }} />
                ))}
              </div>
              <span style={{ fontSize: '0.75rem', color: strength.color }}>{strength.label} password</span>
            </div>
          )}
        </div>

        <div style={{ marginBottom: 'var(--space-5)' }}>
          <PasswordField
            id="confirmPassword"
            label="Confirm Password"
            value={form.confirmPassword}
            onChange={update('confirmPassword')}
            placeholder="Repeat your password"
            error={errors.confirmPassword}
          />
          {form.confirmPassword && form.password === form.confirmPassword && (
            <span style={{ fontSize: '0.78rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
              <Check size={12} /> Passwords match
            </span>
          )}
        </div>

        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 'var(--space-6)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={agreed}
            onChange={e => setAgreed(e.target.checked)}
            style={{ marginTop: 3, accentColor: 'var(--forge)' }}
          />
          <span style={{ fontSize: '0.85rem', color: 'var(--ink-40)', lineHeight: 1.6 }}>
            I agree to the{' '}
            <Link to="/terms" style={{ color: 'var(--forge)' }}>Terms of Service</Link>
            {' '}and{' '}
            <Link to="/privacy" style={{ color: 'var(--forge)' }}>Privacy Policy</Link>
          </span>
        </label>
        {errors.agreed && <div className="form-error" style={{ marginTop: -16, marginBottom: 16 }}><AlertCircle size={12} /> {errors.agreed}</div>}

        <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Creating account…</> : 'Create Account'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-5)', fontSize: '0.9rem', color: 'var(--ink-40)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--forge)', fontWeight: 600 }}>Sign in</Link>
        </div>
      </form>
    </AuthLayout>
  )
}


// ===== FORGOT PASSWORD =====
export function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validateEmail(email)) { setError('Enter a valid email address'); return }
    setLoading(true)
    try {
      await requestPasswordReset(email)
      setSent(true)
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  if (sent) {
    return (
      <AuthLayout title="Check your email" subtitle="Password reset instructions sent">
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, background: 'rgba(0,200,117,0.15)', border: '1px solid rgba(0,200,117,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)' }}>
            <Check size={28} color="var(--success)" />
          </div>
          <p style={{ marginBottom: 'var(--space-6)' }}>
            We've sent password reset instructions to <strong style={{ color: 'var(--white)' }}>{email}</strong>.
            Check your inbox (and spam folder).
          </p>
          <Link to="/login" className="btn btn-secondary" style={{ display: 'inline-flex' }}>
            <ArrowLeft size={16} /> Back to Sign In
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset password" subtitle="Enter your email to receive reset instructions">
      <form onSubmit={handleSubmit}>
        {error && (
          <div style={{ background: 'rgba(255,59,92,0.1)', border: '1px solid rgba(255,59,92,0.3)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3) var(--space-4)', marginBottom: 'var(--space-5)', display: 'flex', gap: 8, color: 'var(--error)', fontSize: '0.88rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
          <label className="form-label">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="john@example.co.uk"
            className="form-input"
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Sending…</> : 'Send Reset Link'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-5)' }}>
          <Link to="/login" style={{ color: 'var(--ink-40)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}

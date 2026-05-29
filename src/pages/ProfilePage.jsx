// ============================================
// Profile Page – account management
// ============================================

import React, { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { User, Mail, Phone, MapPin, Lock, Check, AlertCircle, Package } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateEmail, validatePostcode, formatDate } from '../utils/helpers'

export default function ProfilePage() {
  const { user, updateProfile, isAuthenticated } = useAuth()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState('account')

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: '/profile' }} replace />

  return (
    <main className="page">
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--surface-border)', padding: 'var(--space-8) 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
            <div style={{
              width: 64, height: 64,
              background: 'var(--forge)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 800, fontSize: '1.4rem', color: 'white',
            }}>
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem' }}>{user.firstName} {user.lastName}</h1>
              <p style={{ color: 'var(--ink-40)', fontSize: '0.9rem' }}>
                Member since {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-8)', alignItems: 'flex-start' }}>
          {/* Sidebar nav */}
          <aside>
            {[
              { id: 'account', label: 'Account Details', icon: <User size={16} /> },
              { id: 'address', label: 'Address', icon: <MapPin size={16} /> },
              { id: 'security', label: 'Security', icon: <Lock size={16} /> },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  width: '100%',
                  padding: 'var(--space-3) var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  background: activeTab === item.id ? 'var(--forge-glow)' : 'transparent',
                  border: `1px solid ${activeTab === item.id ? 'rgba(255,77,28,0.3)' : 'transparent'}`,
                  color: activeTab === item.id ? 'var(--forge)' : 'var(--ink-40)',
                  fontWeight: activeTab === item.id ? 600 : 400,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  marginBottom: 4,
                  textAlign: 'left',
                  transition: 'all 0.15s',
                }}
              >
                {item.icon} {item.label}
              </button>
            ))}

            <hr className="divider" />
            <Link
              to="/orders"
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--ink-40)', fontSize: '0.9rem',
              }}
            >
              <Package size={16} /> My Orders
            </Link>
          </aside>

          {/* Content */}
          <div className="card" style={{ padding: 'var(--space-6)' }}>
            {activeTab === 'account' && <AccountTab user={user} updateProfile={updateProfile} toast={toast} />}
            {activeTab === 'address' && <AddressTab user={user} updateProfile={updateProfile} toast={toast} />}
            {activeTab === 'security' && <SecurityTab />}
          </div>
        </div>
      </div>
    </main>
  )
}

function AccountTab({ user, updateProfile, toast }) {
  const [form, setForm] = useState({ firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '', phone: user.phone || '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const update = key => e => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleSave = async () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!validateEmail(form.email)) e.email = 'Invalid email'
    setErrors(e)
    if (Object.keys(e).length) return

    setLoading(true)
    try {
      await updateProfile(form)
      toast.success('Account details updated')
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (e) {
      toast.error(e.message)
    }
    setLoading(false)
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-6)' }}>Account Details</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
        {[
          { key: 'firstName', label: 'First Name', placeholder: 'John' },
          { key: 'lastName', label: 'Last Name', placeholder: 'Smith' },
        ].map(({ key, label, placeholder }) => (
          <div key={key} className="form-group">
            <label className="form-label">{label}</label>
            <input value={form[key]} onChange={update(key)} placeholder={placeholder} className={`form-input ${errors[key] ? 'error' : ''}`} />
            {errors[key] && <span className="form-error"><AlertCircle size={12} /> {errors[key]}</span>}
          </div>
        ))}
      </div>

      <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
        <label className="form-label">Email Address</label>
        <input type="email" value={form.email} onChange={update('email')} placeholder="john@example.co.uk" className={`form-input ${errors.email ? 'error' : ''}`} />
        {errors.email && <span className="form-error"><AlertCircle size={12} /> {errors.email}</span>}
      </div>

      <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
        <label className="form-label">Phone Number <span style={{ color: 'var(--ink-60)', fontWeight: 400 }}>(optional)</span></label>
        <input type="tel" value={form.phone} onChange={update('phone')} placeholder="07700 900123" className="form-input" />
      </div>

      <button onClick={handleSave} disabled={loading} className="btn btn-primary">
        {loading ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Saving…</> : saved ? <><Check size={14} /> Saved!</> : 'Save Changes'}
      </button>
    </div>
  )
}

function AddressTab({ user, updateProfile, toast }) {
  const saved_addr = user.address || {}
  const [form, setForm] = useState({
    line1: saved_addr.line1 || '',
    line2: saved_addr.line2 || '',
    city: saved_addr.city || '',
    county: saved_addr.county || '',
    postcode: saved_addr.postcode || '',
    country: saved_addr.country || 'United Kingdom',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const update = key => e => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleSave = async () => {
    const e = {}
    if (!form.line1.trim()) e.line1 = 'Address required'
    if (!form.city.trim()) e.city = 'City required'
    if (!validatePostcode(form.postcode)) e.postcode = 'Invalid UK postcode'
    setErrors(e)
    if (Object.keys(e).length) return

    setLoading(true)
    await updateProfile({ address: form })
    toast.success('Address saved')
    setLoading(false)
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-6)' }}>Default Delivery Address</h2>

      <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
        <label className="form-label">Address Line 1</label>
        <input value={form.line1} onChange={update('line1')} placeholder="123 High Street" className={`form-input ${errors.line1 ? 'error' : ''}`} />
        {errors.line1 && <span className="form-error"><AlertCircle size={12} /> {errors.line1}</span>}
      </div>

      <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
        <label className="form-label">Address Line 2 <span style={{ color: 'var(--ink-60)', fontWeight: 400 }}>(optional)</span></label>
        <input value={form.line2} onChange={update('line2')} placeholder="Flat 4" className="form-input" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
        {[
          { key: 'city', label: 'Town / City', placeholder: 'Manchester', err: errors.city },
          { key: 'county', label: 'County', placeholder: 'Greater Manchester', err: errors.county },
        ].map(({ key, label, placeholder, err }) => (
          <div key={key} className="form-group">
            <label className="form-label">{label}</label>
            <input value={form[key]} onChange={update(key)} placeholder={placeholder} className={`form-input ${err ? 'error' : ''}`} />
            {err && <span className="form-error"><AlertCircle size={12} /> {err}</span>}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="form-group">
          <label className="form-label">Postcode</label>
          <input value={form.postcode} onChange={e => setForm(p => ({ ...p, postcode: e.target.value.toUpperCase() }))} placeholder="M1 5QA" className={`form-input ${errors.postcode ? 'error' : ''}`} />
          {errors.postcode && <span className="form-error"><AlertCircle size={12} /> {errors.postcode}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Country</label>
          <select value={form.country} onChange={update('country')} className="form-input">
            <option>United Kingdom</option>
            <option>Republic of Ireland</option>
          </select>
        </div>
      </div>

      <button onClick={handleSave} disabled={loading} className="btn btn-primary">
        {loading ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Saving…</> : 'Save Address'}
      </button>
    </div>
  )
}

function SecurityTab() {
  const [form, setForm] = useState({ current: '', newPassword: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const { toast } = useToast()

  const handleChange = async () => {
    const e = {}
    if (!form.current) e.current = 'Enter your current password'
    if (form.newPassword.length < 8) e.newPassword = 'At least 8 characters'
    if (form.newPassword !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    if (Object.keys(e).length) return
    // In production: call server to update password
    toast.success('Password changed successfully')
    setForm({ current: '', newPassword: '', confirm: '' })
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-6)' }}>Security</h2>
      <h4 style={{ marginBottom: 'var(--space-4)', fontSize: '1rem' }}>Change Password</h4>

      {[
        { key: 'current', label: 'Current Password', placeholder: 'Your current password' },
        { key: 'newPassword', label: 'New Password', placeholder: 'Minimum 8 characters' },
        { key: 'confirm', label: 'Confirm New Password', placeholder: 'Repeat new password' },
      ].map(({ key, label, placeholder }) => (
        <div key={key} className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
          <label className="form-label">{label}</label>
          <input type="password" value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder} className={`form-input ${errors[key] ? 'error' : ''}`} />
          {errors[key] && <span className="form-error"><AlertCircle size={12} /> {errors[key]}</span>}
        </div>
      ))}

      <button onClick={handleChange} className="btn btn-primary" style={{ marginTop: 'var(--space-2)' }}>
        Update Password
      </button>
    </div>
  )
}

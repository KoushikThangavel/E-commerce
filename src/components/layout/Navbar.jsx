// ============================================
// Navbar – main navigation component
// ============================================

import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, User, Menu, X, Search, LogOut,
  Package, Settings, ChevronDown, Printer, Shield
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const userMenuRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
      setMobileOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/custom', label: 'Custom Print' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        height: 'var(--nav-height)',
        zIndex: 900,
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        background: scrolled ? 'rgba(10,10,15,0.92)' : 'rgba(10,10,15,0.6)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${scrolled ? 'var(--surface-border)' : 'transparent'}`,
      }}
    >
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        {/* Logo */}
        <Link
          to="/"
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginRight: 'auto' }}
          onClick={() => setMobileOpen(false)}
        >
          <div style={{
            width: 36, height: 36,
            background: 'var(--forge)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Printer size={20} color="white" />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.1rem',
              letterSpacing: '-0.03em',
              color: 'var(--white)',
              lineHeight: 1.1,
            }}>
              FormForge<span style={{ color: 'var(--forge)' }}>3D</span>
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--ink-40)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              UK 3D Printing
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hide-mobile" style={{ display: 'flex', gap: 4 }}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: isActive ? 'var(--forge)' : 'var(--ink-20)',
                background: isActive ? 'var(--forge-glow)' : 'transparent',
                transition: 'all 0.2s',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Search (desktop) */}
        <div className="hide-mobile" style={{ position: 'relative' }}>
          {searchOpen ? (
            <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center' }}>
              <input
                ref={searchRef}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                autoFocus
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border-strong)',
                  color: 'var(--white)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  width: 220,
                }}
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="btn-ghost" style={{ marginLeft: 4 }}>
                <X size={18} />
              </button>
            </form>
          ) : (
            <button className="btn-ghost" onClick={() => setSearchOpen(true)} style={{ color: 'var(--ink-20)' }}>
              <Search size={20} />
            </button>
          )}
        </div>

        {/* Cart */}
        <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', padding: 8 }}>
          <ShoppingCart size={22} color="var(--ink-20)" />
          {itemCount > 0 && (
            <span style={{
              position: 'absolute',
              top: 0, right: 0,
              background: 'var(--forge)',
              color: 'white',
              borderRadius: '50%',
              width: 18, height: 18,
              fontSize: '0.7rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
            }}>
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </Link>

        {/* User Menu */}
        <div style={{ position: 'relative' }} ref={userMenuRef}>
          {user ? (
            <>
              <button
                onClick={() => setUserMenuOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '6px 12px',
                  color: 'var(--white)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'border-color 0.2s',
                }}
              >
                <div style={{
                  width: 26, height: 26,
                  background: 'var(--forge)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: 'white',
                }}>
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <span className="hide-mobile">{user.firstName}</span>
                <ChevronDown size={14} />
              </button>

              {userMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  background: 'var(--surface-1)',
                  border: '1px solid var(--surface-border-strong)',
                  borderRadius: 'var(--radius-lg)',
                  minWidth: 200,
                  boxShadow: 'var(--shadow-lg)',
                  overflow: 'hidden',
                  zIndex: 100,
                  animation: 'slideUp 0.2s var(--ease-out)',
                }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--surface-border)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.firstName} {user.lastName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-40)' }}>{user.email}</div>
                    {isAdmin && (
                      <span className="badge badge-forge" style={{ marginTop: 6 }}>Admin</span>
                    )}
                  </div>

                  <div style={{ padding: 6 }}>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        style={menuItemStyle}
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Shield size={16} /> Admin Dashboard
                      </Link>
                    )}
                    <Link
                      to="/profile"
                      style={menuItemStyle}
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User size={16} /> My Profile
                    </Link>
                    <Link
                      to="/orders"
                      style={menuItemStyle}
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Package size={16} /> My Orders
                    </Link>
                  </div>

                  <div style={{ padding: 6, borderTop: '1px solid var(--surface-border)' }}>
                    <button
                      onClick={handleLogout}
                      style={{ ...menuItemStyle, width: '100%', color: 'var(--error)', cursor: 'pointer' }}
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="hide-mobile" style={{ display: 'flex', gap: 8 }}>
              <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="hide-desktop"
          onClick={() => setMobileOpen(v => !v)}
          style={{ background: 'none', border: 'none', color: 'var(--white)', padding: 4 }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0, right: 0,
          background: 'rgba(10,10,15,0.98)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--surface-border)',
          padding: 'var(--space-4)',
          animation: 'slideUp 0.25s var(--ease-out)',
        }}>
          {/* Mobile search */}
          <form onSubmit={handleSearch} style={{ marginBottom: 'var(--space-4)' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)' }} />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                style={{
                  width: '100%',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--surface-border)',
                  color: 'var(--white)',
                  padding: '10px 12px 10px 36px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
          </form>

          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({
                display: 'block',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                color: isActive ? 'var(--forge)' : 'var(--white)',
                background: isActive ? 'var(--forge-glow)' : 'transparent',
                marginBottom: 4,
              })}
            >
              {link.label}
            </NavLink>
          ))}

          <hr className="divider" />

          {user ? (
            <>
              <Link to="/profile" style={{ ...mobileMenuItemStyle }} onClick={() => setMobileOpen(false)}>
                <User size={16} /> Profile
              </Link>
              <Link to="/orders" style={mobileMenuItemStyle} onClick={() => setMobileOpen(false)}>
                <Package size={16} /> Orders
              </Link>
              {isAdmin && (
                <Link to="/admin" style={mobileMenuItemStyle} onClick={() => setMobileOpen(false)}>
                  <Shield size={16} /> Admin
                </Link>
              )}
              <button
                onClick={() => { handleLogout(); setMobileOpen(false) }}
                style={{ ...mobileMenuItemStyle, color: 'var(--error)', background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: 8, paddingTop: 8 }}>
              <Link to="/login" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>Sign In</Link>
              <Link to="/register" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

const menuItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 12px',
  borderRadius: 'var(--radius-md)',
  fontSize: '0.9rem',
  color: 'var(--ink-20)',
  fontWeight: 500,
  transition: 'all 0.15s',
  textDecoration: 'none',
  background: 'none',
  border: 'none',
  width: '100%',
  cursor: 'pointer',
}

const mobileMenuItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '12px 16px',
  borderRadius: 'var(--radius-md)',
  color: 'var(--white)',
  fontSize: '0.95rem',
  fontWeight: 500,
  textDecoration: 'none',
  marginBottom: 4,
}

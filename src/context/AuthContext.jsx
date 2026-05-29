// ============================================
// Auth Context – manages user session state
// Uses localStorage for persistence (in production: JWT + server)
// ============================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../data/products'

const AuthContext = createContext(null)

// Mock user database stored in localStorage
const USERS_KEY = 'ff3d_users'
const SESSION_KEY = 'ff3d_session'

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch { return [] }
}

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session on mount
  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY))
      if (session?.user) {
        setUser(session.user)
      }
    } catch {}
    setLoading(false)
  }, [])

  // Persist session whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ user }))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [user])

  // Register a new account
  const register = useCallback(async ({ firstName, lastName, email, password }) => {
    await new Promise(r => setTimeout(r, 600)) // simulate network
    const users = getUsers()

    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.')
    }

    const newUser = {
      id: `user_${Date.now()}`,
      firstName,
      lastName,
      email: email.toLowerCase(),
      password, // In production: bcrypt hash server-side
      createdAt: new Date().toISOString(),
      isAdmin: false,
      address: null,
      phone: '',
    }

    saveUsers([...users, newUser])

    const safeUser = { ...newUser }
    delete safeUser.password
    setUser(safeUser)
    return safeUser
  }, [])

  // Login
  const login = useCallback(async ({ email, password }) => {
    await new Promise(r => setTimeout(r, 600))

    // Check admin credentials
    if (email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser = {
        id: 'admin_001',
        firstName: 'Admin',
        lastName: 'User',
        email: ADMIN_EMAIL,
        isAdmin: true,
        createdAt: new Date().toISOString(),
      }
      setUser(adminUser)
      return adminUser
    }

    const users = getUsers()
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!found) {
      throw new Error('Invalid email or password.')
    }

    const safeUser = { ...found }
    delete safeUser.password
    setUser(safeUser)
    return safeUser
  }, [])

  // Logout
  const logout = useCallback(() => {
    setUser(null)
  }, [])

  // Update profile
  const updateProfile = useCallback(async (updates) => {
    await new Promise(r => setTimeout(r, 400))
    const users = getUsers()
    const idx = users.findIndex(u => u.id === user.id)

    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates }
      saveUsers(users)
    }

    const updated = { ...user, ...updates }
    setUser(updated)
    return updated
  }, [user])

  // Password reset (mock: just returns success)
  const requestPasswordReset = useCallback(async (email) => {
    await new Promise(r => setTimeout(r, 800))
    const users = getUsers()
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (!found) throw new Error('No account found with this email address.')
    // In production: send reset email via server
    return true
  }, [])

  const value = {
    user,
    loading,
    isAdmin: user?.isAdmin || false,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateProfile,
    requestPasswordReset,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

// ============================================
// Orders Context – order management
// ============================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const OrdersContext = createContext(null)
const ORDERS_KEY = 'ff3d_orders'

const generateOrderId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id = 'FF-'
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return id
}

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]')
      setOrders(saved)
    } catch {}
  }, [])

  const saveOrders = (newOrders) => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders))
    setOrders(newOrders)
  }

  // Create a new order after checkout
  const createOrder = useCallback((orderData) => {
    const order = {
      id: generateOrderId(),
      ...orderData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        { status: 'confirmed', date: new Date().toISOString(), note: 'Order confirmed and payment received' }
      ]
    }
    const updated = [order, ...orders]
    saveOrders(updated)
    return order
  }, [orders])

  // Get orders for a specific user
  const getUserOrders = useCallback((userId) => {
    return orders.filter(o => o.userId === userId).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )
  }, [orders])

  // Get all orders (admin)
  const getAllOrders = useCallback(() => {
    return [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders])

  // Update order status (admin)
  const updateOrderStatus = useCallback((orderId, newStatus, note = '') => {
    const updated = orders.map(o => {
      if (o.id !== orderId) return o
      return {
        ...o,
        status: newStatus,
        updatedAt: new Date().toISOString(),
        timeline: [
          ...o.timeline,
          { status: newStatus, date: new Date().toISOString(), note }
        ]
      }
    })
    saveOrders(updated)
  }, [orders])

  // Get order by ID
  const getOrder = useCallback((orderId) => {
    return orders.find(o => o.id === orderId) || null
  }, [orders])

  // Analytics data for admin
  const getAnalytics = useCallback(() => {
    const totalRevenue = orders.reduce((s, o) => o.status !== 'cancelled' ? s + o.total : s, 0)
    const totalOrders = orders.length
    const pendingOrders = orders.filter(o => ['pending', 'confirmed', 'processing', 'printing'].includes(o.status)).length
    const customJobs = orders.filter(o => o.items?.some(i => i.isCustom)).length

    // Revenue by day (last 7 days)
    const last7 = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dateStr = d.toISOString().split('T')[0]
      const dayOrders = orders.filter(o => o.createdAt?.startsWith(dateStr) && o.status !== 'cancelled')
      last7.push({
        date: d.toLocaleDateString('en-GB', { weekday: 'short' }),
        revenue: dayOrders.reduce((s, o) => s + o.total, 0),
        count: dayOrders.length,
      })
    }

    return { totalRevenue, totalOrders, pendingOrders, customJobs, last7 }
  }, [orders])

  return (
    <OrdersContext.Provider value={{
      orders,
      createOrder,
      getUserOrders,
      getAllOrders,
      updateOrderStatus,
      getOrder,
      getAnalytics,
    }}>
      {children}
    </OrdersContext.Provider>
  )
}

export const useOrders = () => {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider')
  return ctx
}

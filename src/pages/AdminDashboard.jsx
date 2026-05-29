// ============================================
// Admin Dashboard – full store management
// ============================================

import React, { useState, useMemo } from 'react'
import { useToast } from '../context/ToastContext'
import { Navigate } from 'react-router-dom'
import {
  BarChart2, Package, ShoppingBag, Users, TrendingUp,
  Edit2, Trash2, Plus, Check, X, Eye, ChevronDown,
  Search, Download, AlertCircle, Upload
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { formatPrice, formatDate, formatDateTime, getStatusConfig } from '../utils/helpers'
import { PRODUCTS as INITIAL_PRODUCTS, ORDER_STATUSES } from '../data/products'

const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart2 size={16} /> },
  { id: 'orders', label: 'Orders', icon: <ShoppingBag size={16} /> },
  { id: 'products', label: 'Products', icon: <Package size={16} /> },
]

// Simple bar chart
function MiniBarChart({ data }) {
  const max = Math.max(...data.map(d => d.revenue), 1)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{
            width: '100%',
            height: `${Math.max(4, (d.revenue / max) * 70)}px`,
            background: d.revenue > 0 ? 'var(--forge)' : 'var(--surface-3)',
            borderRadius: '3px 3px 0 0',
            transition: 'height 0.4s var(--ease-out)',
            minHeight: 4,
          }} />
          <span style={{ fontSize: '0.65rem', color: 'var(--ink-60)' }}>{d.date}</span>
        </div>
      ))}
    </div>
  )
}

export default function AdminDashboard() {
  const { user, isAdmin } = useAuth()
  const { getAllOrders, updateOrderStatus, getAnalytics } = useOrders()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [products, setProducts] = useState(INITIAL_PRODUCTS)

  if (!isAdmin) return <Navigate to="/" replace />

  const orders = getAllOrders()
  const analytics = getAnalytics()

  return (
    <main className="page">
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--surface-border)', padding: 'var(--space-5) 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '1.5rem' }}>Admin Dashboard</h1>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-40)' }}>Welcome back, {user.firstName}</p>
            </div>
            <span className="badge badge-forge">Administrator</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-6) var(--space-6)' }}>
        {/* Tab navigation */}
        <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
          {ADMIN_TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <DashboardTab analytics={analytics} orders={orders} />
        )}

        {activeTab === 'orders' && (
          <OrdersTab orders={orders} updateOrderStatus={updateOrderStatus} />
        )}

        {activeTab === 'products' && (
          <ProductsTab products={products} setProducts={setProducts} />
        )}
      </div>
    </main>
  )
}

// ===== DASHBOARD TAB =====
function DashboardTab({ analytics, orders }) {
  const METRICS = [
    { label: 'Total Revenue', value: formatPrice(analytics.totalRevenue), change: '+12.4%', positive: true, icon: <TrendingUp size={20} /> },
    { label: 'Total Orders', value: analytics.totalOrders, change: '+8.1%', positive: true, icon: <ShoppingBag size={20} /> },
    { label: 'Pending Orders', value: analytics.pendingOrders, change: null, icon: <Package size={20} /> },
    { label: 'Custom Jobs', value: analytics.customJobs, change: '+22%', positive: true, icon: <Upload size={20} /> },
  ]

  const recentOrders = orders.slice(0, 5)

  return (
    <div>
      {/* Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {METRICS.map((m, i) => (
          <div key={i} className="card" style={{ padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
              <div style={{ color: 'var(--ink-40)' }}>{m.icon}</div>
              {m.change && (
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: m.positive ? 'var(--success)' : 'var(--error)' }}>
                  {m.change}
                </span>
              )}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color: 'var(--white)', marginBottom: 4 }}>
              {m.value}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-40)' }}>{m.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        {/* Revenue chart */}
        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h4 style={{ marginBottom: 4, fontSize: '1rem', fontFamily: 'var(--font-display)' }}>Revenue – Last 7 Days</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-40)', marginBottom: 'var(--space-5)' }}>
            Total: {formatPrice(analytics.last7.reduce((s, d) => s + d.revenue, 0))}
          </p>
          <MiniBarChart data={analytics.last7} />
        </div>

        {/* Order status breakdown */}
        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h4 style={{ marginBottom: 'var(--space-5)', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>Orders by Status</h4>
          {ORDER_STATUSES.map(status => {
            const count = orders.filter(o => o.status === status.id).length
            const pct = orders.length > 0 ? (count / orders.length) * 100 : 0
            return (
              <div key={status.id} style={{ marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`badge badge-${status.color}`} style={{ padding: '1px 8px', fontSize: '0.68rem' }}>{status.label}</span>
                  </span>
                  <span style={{ color: 'var(--ink-40)' }}>{count}</span>
                </div>
                <div style={{ height: 4, background: 'var(--surface-3)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: 'var(--forge)', width: `${pct}%`, borderRadius: 2, transition: 'width 0.5s' }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent orders */}
      <div className="card" style={{ padding: 'var(--space-5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Recent Orders</h4>
          <button onClick={() => {}} style={{ fontSize: '0.82rem', color: 'var(--forge)', background: 'none', border: 'none', cursor: 'pointer' }}>
            View all →
          </button>
        </div>
        {recentOrders.length === 0 ? (
          <p style={{ color: 'var(--ink-60)', fontSize: '0.9rem', textAlign: 'center', padding: 'var(--space-8)' }}>No orders yet</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} style={{ padding: 'var(--space-2) var(--space-3)', textAlign: 'left', color: 'var(--ink-40)', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => {
                  const cfg = getStatusConfig(order.status)
                  return (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                      <td style={{ padding: 'var(--space-3)', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)', fontSize: '0.82rem' }}>{order.id}</td>
                      <td style={{ padding: 'var(--space-3)' }}>
                        <div style={{ fontWeight: 600 }}>{order.userName}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-40)' }}>{order.userEmail}</div>
                      </td>
                      <td style={{ padding: 'var(--space-3)', color: 'var(--ink-40)' }}>{order.items?.length || 0}</td>
                      <td style={{ padding: 'var(--space-3)', fontWeight: 700, color: 'var(--forge)' }}>{formatPrice(order.total)}</td>
                      <td style={{ padding: 'var(--space-3)' }}><span className={`badge badge-${cfg.color}`}>{cfg.label}</span></td>
                      <td style={{ padding: 'var(--space-3)', color: 'var(--ink-40)', fontSize: '0.78rem' }}>{formatDate(order.createdAt)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ===== ORDERS TAB =====
function OrdersTab({ orders, updateOrderStatus }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [updatingId, setUpdatingId] = useState(null)

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.userName?.toLowerCase().includes(search.toLowerCase()) || o.userEmail?.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || o.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [orders, search, statusFilter])

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId)
    updateOrderStatus(orderId, newStatus)
    await new Promise(r => setTimeout(r, 400))
    setUpdatingId(null)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: selectedOrder ? '1fr 380px' : '1fr', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
      <div>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders…" className="form-input" style={{ paddingLeft: 36 }} />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="form-input" style={{ width: 'auto', minWidth: 160 }}>
            <option value="all">All Statuses</option>
            {ORDER_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--surface-border)' }}>
                {['Order', 'Customer', 'Total', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} style={{ padding: 'var(--space-2) var(--space-3)', textAlign: 'left', color: 'var(--ink-40)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} style={{ padding: 'var(--space-10)', textAlign: 'center', color: 'var(--ink-60)' }}>No orders found</td></tr>
              ) : filtered.map(order => {
                const cfg = getStatusConfig(order.status)
                return (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                    style={{
                      borderBottom: '1px solid var(--surface-border)',
                      cursor: 'pointer',
                      background: selectedOrder?.id === order.id ? 'var(--forge-glow)' : 'transparent',
                      transition: 'background 0.15s',
                    }}
                  >
                    <td style={{ padding: 'var(--space-3)', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{order.id}</td>
                    <td style={{ padding: 'var(--space-3)' }}>
                      <div style={{ fontWeight: 600 }}>{order.userName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-40)' }}>{order.userEmail}</div>
                    </td>
                    <td style={{ padding: 'var(--space-3)', fontWeight: 700 }}>{formatPrice(order.total)}</td>
                    <td style={{ padding: 'var(--space-3)' }}>
                      <select
                        value={order.status}
                        onClick={e => e.stopPropagation()}
                        onChange={e => handleStatusUpdate(order.id, e.target.value)}
                        style={{
                          background: 'var(--surface-2)',
                          border: '1px solid var(--surface-border)',
                          color: 'var(--white)',
                          padding: '4px 8px',
                          borderRadius: 6,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                        }}
                        disabled={updatingId === order.id}
                      >
                        {ORDER_STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: 'var(--space-3)', color: 'var(--ink-40)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>{formatDate(order.createdAt)}</td>
                    <td style={{ padding: 'var(--space-3)' }}>
                      <button
                        onClick={e => { e.stopPropagation(); setSelectedOrder(selectedOrder?.id === order.id ? null : order) }}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)', display: 'flex' }}
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail */}
      {selectedOrder && (
        <div className="card" style={{ padding: 'var(--space-5)', position: 'sticky', top: 'calc(var(--nav-height) + 16px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)' }}>{selectedOrder.id}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-40)' }}>{formatDateTime(selectedOrder.createdAt)}</div>
            </div>
            <button onClick={() => setSelectedOrder(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)' }}>
              <X size={16} />
            </button>
          </div>

          <div style={{ background: 'var(--surface-2)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3)', marginBottom: 'var(--space-4)', fontSize: '0.82rem' }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{selectedOrder.userName}</div>
            <div style={{ color: 'var(--ink-40)' }}>{selectedOrder.userEmail}</div>
            {selectedOrder.details?.phone && <div style={{ color: 'var(--ink-40)' }}>{selectedOrder.details.phone}</div>}
            <hr style={{ border: 'none', borderTop: '1px solid var(--surface-border)', margin: '8px 0' }} />
            <div style={{ color: 'var(--ink-40)' }}>
              {selectedOrder.address?.line1}<br />
              {selectedOrder.address?.city}, {selectedOrder.address?.postcode}
            </div>
          </div>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            {selectedOrder.items?.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--surface-border)', alignItems: 'center' }}>
                <div style={{ width: 36, height: 36, borderRadius: 4, overflow: 'hidden', background: 'var(--surface-2)', flexShrink: 0 }}>
                  {item.image && <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                </div>
                <div style={{ flex: 1, fontSize: '0.8rem' }}>
                  <div style={{ fontWeight: 600, lineHeight: 1.3 }}>{item.name}</div>
                  <div style={{ color: 'var(--ink-40)' }}>× {item.quantity} {item.isCustom ? '· Custom' : ''}</div>
                  {item.customDetails && (
                    <div style={{ color: 'var(--electric)', fontSize: '0.72rem' }}>
                      File: {item.customDetails.fileName}
                    </div>
                  )}
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.82rem', marginBottom: 'var(--space-4)' }}>
            {[
              ['Subtotal', formatPrice(selectedOrder.subtotal)],
              selectedOrder.couponDiscount > 0 ? ['Discount', `–${formatPrice(selectedOrder.couponDiscount)}`] : null,
              ['Shipping', selectedOrder.shippingCost === 0 ? 'FREE' : formatPrice(selectedOrder.shippingCost)],
              ['VAT', formatPrice(selectedOrder.vatAmount)],
            ].filter(Boolean).map(([label, val], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                <span style={{ color: 'var(--ink-40)' }}>{label}</span>
                <span>{val}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontFamily: 'var(--font-display)', borderTop: '1px solid var(--surface-border)', marginTop: 6, paddingTop: 6 }}>
              <span>Total</span>
              <span style={{ color: 'var(--forge)' }}>{formatPrice(selectedOrder.total)}</span>
            </div>
          </div>

          {selectedOrder.payment && (
            <div style={{ fontSize: '0.78rem', color: 'var(--ink-40)', background: 'var(--surface-2)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3)' }}>
              Payment: {selectedOrder.payment.brand} ···{selectedOrder.payment.last4} · ID: {selectedOrder.payment.paymentIntentId?.slice(0, 12)}…
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ===== PRODUCTS TAB =====
function ProductsTab({ products, setProducts }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [search, setSearch] = useState('')
  const [editForm, setEditForm] = useState({})
  const { toast } = useToast()

  const filtered = products.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))

  const startEdit = (product) => {
    setEditingId(product.id)
    setEditForm({ name: product.name, price: product.price, stock: product.stock, description: product.description })
  }

  const saveEdit = (productId) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...editForm, price: parseFloat(editForm.price) || p.price } : p))
    setEditingId(null)
    toast.success('Product updated')
  }

  const deleteProduct = (productId) => {
    if (!window.confirm('Delete this product?')) return
    setProducts(prev => prev.filter(p => p.id !== productId))
    toast.success('Product deleted')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" className="form-input" style={{ paddingLeft: 36 }} />
        </div>
        <button onClick={() => setShowAddForm(v => !v)} className="btn btn-primary" style={{ gap: 8 }}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {showAddForm && (
        <AddProductForm
          onAdd={(newProduct) => {
            setProducts(prev => [newProduct, ...prev])
            setShowAddForm(false)
            toast.success('Product added!')
          }}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--surface-border)' }}>
              {['Product', 'Category', 'Price', 'Stock', 'Rating', 'Actions'].map(h => (
                <th key={h} style={{ padding: 'var(--space-2) var(--space-3)', textAlign: 'left', color: 'var(--ink-40)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 6, overflow: 'hidden', background: 'var(--surface-2)', flexShrink: 0 }}>
                      <img src={product.images?.[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      {editingId === product.id ? (
                        <input value={editForm.name} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} className="form-input" style={{ padding: '4px 8px', fontSize: '0.82rem', width: 200 }} />
                      ) : (
                        <div style={{ fontWeight: 600, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
                      )}
                    </div>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3)', color: 'var(--ink-40)', fontSize: '0.8rem' }}>
                  {product.category.replace('-', ' ')}
                </td>
                <td style={{ padding: 'var(--space-3)' }}>
                  {editingId === product.id ? (
                    <input type="number" value={editForm.price} onChange={e => setEditForm(p => ({ ...p, price: e.target.value }))} className="form-input" style={{ padding: '4px 8px', fontSize: '0.82rem', width: 80 }} />
                  ) : (
                    <span style={{ color: 'var(--forge)', fontWeight: 700 }}>{formatPrice(product.price)}</span>
                  )}
                </td>
                <td style={{ padding: 'var(--space-3)' }}>
                  {editingId === product.id ? (
                    <input type="number" value={editForm.stock} onChange={e => setEditForm(p => ({ ...p, stock: parseInt(e.target.value) }))} className="form-input" style={{ padding: '4px 8px', fontSize: '0.82rem', width: 70 }} />
                  ) : (
                    <span style={{ color: product.stock < 5 ? 'var(--error)' : product.stock < 10 ? 'var(--warning)' : 'var(--success)', fontWeight: 600 }}>
                      {product.stock}
                    </span>
                  )}
                </td>
                <td style={{ padding: 'var(--space-3)', color: 'var(--warning)' }}>★ {product.rating}</td>
                <td style={{ padding: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {editingId === product.id ? (
                      <>
                        <button onClick={() => saveEdit(product.id)} style={{ background: 'var(--success)', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center' }}>
                          <Check size={13} />
                        </button>
                        <button onClick={() => setEditingId(null)} style={{ background: 'var(--surface-3)', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', color: 'var(--white)', display: 'flex', alignItems: 'center' }}>
                          <X size={13} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(product)} style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', color: 'var(--ink-40)', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => deleteProduct(product.id)} style={{ background: 'rgba(255,59,92,0.1)', border: '1px solid rgba(255,59,92,0.2)', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', color: 'var(--error)', display: 'flex', alignItems: 'center' }}>
                          <Trash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AddProductForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'home-decor',
    material: 'PLA', stock: 10, images: ['https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&q=80']
  })

  const update = key => e => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleAdd = () => {
    if (!form.name || !form.price) { alert('Name and price required'); return }
    onAdd({
      id: `p_${Date.now()}`,
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      rating: 5,
      reviewCount: 0,
      tags: [],
      featured: false,
      new: true,
      comparePrice: null,
    })
  }

  return (
    <div className="card" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-5)', border: '1px solid var(--forge)' }}>
      <h4 style={{ marginBottom: 'var(--space-4)', fontFamily: 'var(--font-display)' }}>Add New Product</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
        <div className="form-group">
          <label className="form-label">Product Name</label>
          <input value={form.name} onChange={update('name')} placeholder="Product name" className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">Price (£)</label>
          <input type="number" value={form.price} onChange={update('price')} placeholder="0.00" className="form-input" />
        </div>
        <div className="form-group">
          <label className="form-label">Stock</label>
          <input type="number" value={form.stock} onChange={update('stock')} className="form-input" />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
        <div className="form-group">
          <label className="form-label">Category</label>
          <select value={form.category} onChange={update('category')} className="form-input">
            {['home-decor','tools','prototypes','art','tech','gaming','education'].map(c => (
              <option key={c} value={c}>{c.replace('-', ' ')}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Material</label>
          <select value={form.material} onChange={update('material')} className="form-input">
            {['PLA','ABS','PETG','Resin','TPU','Nylon'].map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
        <label className="form-label">Description</label>
        <textarea value={form.description} onChange={update('description')} className="form-input" rows={3} />
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <button onClick={handleAdd} className="btn btn-primary"><Check size={14} /> Add Product</button>
        <button onClick={onCancel} className="btn btn-secondary"><X size={14} /> Cancel</button>
      </div>
    </div>
  )
}



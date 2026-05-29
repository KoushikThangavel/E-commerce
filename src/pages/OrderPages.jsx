import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, Truck, Mail, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { formatPrice, formatDate, getStatusConfig } from '../utils/helpers'

export function OrderSuccessPage() {
  const { orderId } = useParams()
  const { getOrder } = useOrders()
  const order = getOrder(orderId)

  if (!order) {
    return (
      <main className="page">
        <div className="container" style={{ padding: 'var(--space-20)', textAlign: 'center' }}>
          <h2>Order not found</h2>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 'var(--space-5)' }}>Go Home</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="container" style={{ padding: 'var(--space-12) var(--space-6)', maxWidth: 680, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
          <div style={{
            width: 80, height: 80,
            background: 'rgba(0,200,117,0.15)',
            border: '2px solid rgba(0,200,117,0.4)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-5)',
          }}>
            <CheckCircle size={40} color="var(--success)" />
          </div>
          <h1 style={{ marginBottom: 'var(--space-3)' }}>Order Confirmed!</h1>
          <p style={{ fontSize: '1.05rem', maxWidth: 400, margin: '0 auto var(--space-4)' }}>
            Thank you, {order.userName?.split(' ')[0]}! Your order has been received.
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'var(--surface-1)', border: '1px solid var(--surface-border)',
            borderRadius: 'var(--radius-full)', padding: '8px 20px', fontSize: '0.9rem',
          }}>
            <span style={{ color: 'var(--ink-40)' }}>Order ID:</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)' }}>{order.id}</span>
          </div>
        </div>

        <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
          <h3 style={{ marginBottom: 'var(--space-5)', fontSize: '1.1rem' }}>What happens next?</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { Icon: Mail, title: 'Confirmation email sent', desc: `Sent to ${order.userEmail}`, done: true },
              { Icon: Package, title: 'Order preparation', desc: 'Printing begins within 1 working day', done: false },
              { Icon: Truck, title: `${order.shippingMethod === 'express' ? 'Express (1–2 days)' : 'Standard (3–5 days)'} delivery`, desc: 'Tracked to your door', done: false },
            ].map(({ Icon, title, desc, done }, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: done ? 'rgba(0,200,117,0.15)' : 'var(--surface-2)',
                  border: `1px solid ${done ? 'rgba(0,200,117,0.3)' : 'var(--surface-border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} color={done ? 'var(--success)' : 'var(--ink-40)'} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: done ? 'var(--success)' : 'var(--white)' }}>{title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-40)', marginTop: 2 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
          <h3 style={{ marginBottom: 'var(--space-5)', fontSize: '1.1rem' }}>Order Summary</h3>
          {order.items?.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: 'var(--space-3) 0', borderBottom: '1px solid var(--surface-border)', alignItems: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--surface-2)', flexShrink: 0 }}>
                {item.image && <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.name}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-40)' }}>Qty: {item.quantity}{item.material ? ` · ${item.material}` : ''}</div>
              </div>
              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.88rem', marginTop: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-40)' }}>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
            </div>
            {order.couponDiscount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--success)' }}>Discount</span>
                <span style={{ color: 'var(--success)' }}>–{formatPrice(order.couponDiscount)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-40)' }}>Shipping</span>
              <span>{order.shippingCost === 0 ? 'FREE' : formatPrice(order.shippingCost)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-40)' }}>VAT (20%)</span><span>{formatPrice(order.vatAmount)}</span>
            </div>
            <hr className="divider" style={{ margin: '4px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
              <span>Total Paid</span>
              <span style={{ color: 'var(--forge)' }}>{formatPrice(order.total)}</span>
            </div>
          </div>

          {order.address && (
            <div style={{ marginTop: 'var(--space-5)', padding: 'var(--space-4)', background: 'var(--surface-2)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
              <div style={{ fontWeight: 600, marginBottom: 6, color: 'var(--ink-20)' }}>Delivering to:</div>
              <div style={{ color: 'var(--ink-40)', lineHeight: 1.8 }}>
                {order.userName}<br />
                {order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ''}<br />
                {order.address.city}, {order.address.postcode}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <Link to="/orders" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            <Package size={16} /> View My Orders
          </Link>
          <Link to="/shop" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  )
}

export function OrdersPage() {
  const { user } = useAuth()
  const { getUserOrders, getOrder } = useOrders()
  const [selectedOrderId, setSelectedOrderId] = React.useState(null)

  if (!user) {
    return (
      <main className="page">
        <div className="container" style={{ padding: 'var(--space-20)', textAlign: 'center' }}>
          <h2>Please sign in to view your orders</h2>
          <Link to="/login" className="btn btn-primary" style={{ marginTop: 'var(--space-5)' }}>Sign In</Link>
        </div>
      </main>
    )
  }

  const orders = getUserOrders(user.id)
  const selectedOrder = selectedOrderId ? getOrder(selectedOrderId) : null

  return (
    <main className="page">
      <div style={{ background: 'var(--surface-1)', borderBottom: '1px solid var(--surface-border)', padding: 'var(--space-8) 0' }}>
        <div className="container">
          <h1>My Orders</h1>
          <p style={{ color: 'var(--ink-40)' }}>{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><Package size={32} /></div>
            <h3>No orders yet</h3>
            <p>When you place an order, it will appear here</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: selectedOrder ? '1fr 420px' : '1fr',
            gap: 'var(--space-6)', alignItems: 'flex-start',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {orders.map(order => {
                const cfg = getStatusConfig(order.status)
                return (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrderId(order.id === selectedOrderId ? null : order.id)}
                    className="card"
                    style={{
                      padding: 'var(--space-5)', cursor: 'pointer',
                      border: `1px solid ${order.id === selectedOrderId ? 'var(--forge)' : 'var(--surface-border)'}`,
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)', fontSize: '0.95rem' }}>{order.id}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-40)', marginTop: 2 }}>{formatDate(order.createdAt)}</div>
                      </div>
                      <span className={`badge badge-${cfg.color}`}>{cfg.label}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                      <div style={{ fontSize: '0.85rem', color: 'var(--ink-40)' }}>{order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}</div>
                      <span className="price" style={{ fontSize: '1.05rem' }}>{formatPrice(order.total)}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {order.items?.slice(0, 5).map((item, i) => (
                        <div key={i} style={{ width: 40, height: 40, borderRadius: 6, overflow: 'hidden', background: 'var(--surface-2)' }}>
                          {item.image && <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {selectedOrder && (
              <div className="card" style={{ padding: 'var(--space-6)', position: 'sticky', top: 'calc(var(--nav-height) + 16px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-5)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--forge)' }}>{selectedOrder.id}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-40)' }}>{formatDate(selectedOrder.createdAt)}</div>
                  </div>
                  <span className={`badge badge-${getStatusConfig(selectedOrder.status).color}`}>{getStatusConfig(selectedOrder.status).label}</span>
                </div>

                <h5 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-40)', marginBottom: 'var(--space-3)' }}>Timeline</h5>
                <div style={{ marginBottom: 'var(--space-5)' }}>
                  {selectedOrder.timeline?.map((event, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0, background: i === 0 ? 'var(--forge)' : 'var(--surface-border)' }} />
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--white)' }}>{getStatusConfig(event.status).label}</div>
                        {event.note && <div style={{ fontSize: '0.78rem', color: 'var(--ink-40)' }}>{event.note}</div>}
                        <div style={{ fontSize: '0.75rem', color: 'var(--ink-60)' }}>{formatDate(event.date)}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="divider" />
                {selectedOrder.items?.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--surface-border)', alignItems: 'center' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 4, overflow: 'hidden', background: 'var(--surface-2)', flexShrink: 0 }}>
                      {item.image && <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div style={{ flex: 1, fontSize: '0.82rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--white)' }}>{item.name}</div>
                      <div style={{ color: 'var(--ink-40)' }}>× {item.quantity}</div>
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginTop: 'var(--space-4)', fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--forge)' }}>{formatPrice(selectedOrder.total)}</span>
                </div>

                {selectedOrder.address && (
                  <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--surface-2)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--ink-40)' }}>
                    <strong style={{ color: 'var(--ink-20)' }}>Delivering to:</strong><br />
                    {selectedOrder.address.line1}, {selectedOrder.address.city}, {selectedOrder.address.postcode}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

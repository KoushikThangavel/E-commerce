// ============================================
// Cart Context – persistent shopping cart
// ============================================

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { VAT_RATE, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING, EXPRESS_SHIPPING } from '../data/products'

const CartContext = createContext(null)
const CART_KEY = 'ff3d_cart'

// Actions
const ADD_ITEM = 'ADD_ITEM'
const REMOVE_ITEM = 'REMOVE_ITEM'
const UPDATE_QTY = 'UPDATE_QTY'
const CLEAR_CART = 'CLEAR_CART'
const SET_SHIPPING = 'SET_SHIPPING'
const APPLY_COUPON = 'APPLY_COUPON'
const REMOVE_COUPON = 'REMOVE_COUPON'
const RESTORE_CART = 'RESTORE_CART'

// Valid coupon codes
const COUPONS = {
  'FORGE10': { discount: 0.10, type: 'percent', description: '10% off your order' },
  'FIRSTPRINT': { discount: 15, type: 'fixed', description: '£15 off first order' },
  'SUMMER20': { discount: 0.20, type: 'percent', description: '20% summer sale' },
}

function cartReducer(state, action) {
  switch (action.type) {
    case RESTORE_CART:
      return { ...state, ...action.payload }

    case ADD_ITEM: {
      const { item } = action
      const existing = state.items.find(i => i.cartId === item.cartId)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.cartId === item.cartId
              ? { ...i, quantity: i.quantity + (item.quantity || 1) }
              : i
          )
        }
      }
      return { ...state, items: [...state.items, { ...item, quantity: item.quantity || 1 }] }
    }

    case REMOVE_ITEM:
      return { ...state, items: state.items.filter(i => i.cartId !== action.cartId) }

    case UPDATE_QTY: {
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter(i => i.cartId !== action.cartId) }
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.cartId === action.cartId ? { ...i, quantity: action.quantity } : i
        )
      }
    }

    case SET_SHIPPING:
      return { ...state, shippingMethod: action.method }

    case APPLY_COUPON: {
      const coupon = COUPONS[action.code.toUpperCase()]
      if (!coupon) throw new Error('Invalid coupon code')
      return { ...state, coupon: { code: action.code.toUpperCase(), ...coupon } }
    }

    case REMOVE_COUPON:
      return { ...state, coupon: null }

    case CLEAR_CART:
      return { ...initialState, shippingMethod: state.shippingMethod }

    default:
      return state
  }
}

const initialState = {
  items: [],
  shippingMethod: 'standard', // 'standard' | 'express' | 'free'
  coupon: null,
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Restore cart from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY))
      if (saved?.items?.length) {
        dispatch({ type: RESTORE_CART, payload: saved })
      }
    } catch {}
  }, [])

  // Persist cart
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(state))
  }, [state])

  // Derived values
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const couponDiscount = state.coupon
    ? state.coupon.type === 'percent'
      ? subtotal * state.coupon.discount
      : Math.min(state.coupon.discount, subtotal)
    : 0

  const discountedSubtotal = subtotal - couponDiscount

  const shippingCost =
    subtotal === 0 ? 0
    : discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0
    : state.shippingMethod === 'express' ? EXPRESS_SHIPPING
    : STANDARD_SHIPPING

  const vatAmount = discountedSubtotal * VAT_RATE
  const total = discountedSubtotal + shippingCost + vatAmount
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)

  const addItem = useCallback((item) => {
    dispatch({ type: ADD_ITEM, item })
  }, [])

  const removeItem = useCallback((cartId) => {
    dispatch({ type: REMOVE_ITEM, cartId })
  }, [])

  const updateQuantity = useCallback((cartId, quantity) => {
    dispatch({ type: UPDATE_QTY, cartId, quantity })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: CLEAR_CART })
  }, [])

  const setShippingMethod = useCallback((method) => {
    dispatch({ type: SET_SHIPPING, method })
  }, [])

  const applyCoupon = useCallback((code) => {
    dispatch({ type: APPLY_COUPON, code })
  }, [])

  const removeCoupon = useCallback(() => {
    dispatch({ type: REMOVE_COUPON })
  }, [])

  const value = {
    items: state.items,
    shippingMethod: state.shippingMethod,
    coupon: state.coupon,
    subtotal,
    couponDiscount,
    discountedSubtotal,
    shippingCost,
    vatAmount,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    setShippingMethod,
    applyCoupon,
    removeCoupon,
    isFreeShipping: discountedSubtotal >= FREE_SHIPPING_THRESHOLD,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

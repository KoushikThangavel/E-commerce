// ============================================
// Utility Functions
// ============================================

// Format price in GBP
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount)
}

// Format date for UK locale
export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Format date + time
export const formatDateTime = (dateStr) => {
  return new Date(dateStr).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Generate a unique cart ID for items
export const generateCartId = (productId, options = {}) => {
  const opts = Object.values(options).join('-')
  return `${productId}-${opts}-${Date.now()}`
}

// Calculate custom print price estimate
export const estimateCustomPrice = ({ material, dimensions, complexity }) => {
  const { width = 10, height = 10, depth = 10 } = dimensions || {}
  const volume = width * height * depth // cm³

  const materialMultipliers = {
    pla: 1,
    abs: 1.3,
    petg: 1.4,
    resin: 2.2,
    tpu: 1.6,
    nylon: 1.8,
  }

  const complexityMultipliers = {
    simple: 1,
    moderate: 1.5,
    complex: 2.2,
    extreme: 3.5,
  }

  const basePrice = 0.08 // £ per cm³
  const matMult = materialMultipliers[material] || 1
  const compMult = complexityMultipliers[complexity] || 1.5
  const setupFee = 8

  const estimated = (volume * basePrice * matMult * compMult) + setupFee
  const min = Math.max(15, estimated * 0.85)
  const max = estimated * 1.15

  return {
    estimated: Math.round(estimated * 100) / 100,
    min: Math.round(min * 100) / 100,
    max: Math.round(max * 100) / 100,
    breakdown: {
      material: Math.round(volume * basePrice * matMult * 100) / 100,
      complexity: Math.round(volume * basePrice * matMult * (compMult - 1) * 100) / 100,
      setup: setupFee,
    }
  }
}

// Validate UK postcode
export const validatePostcode = (postcode) => {
  const re = /^[A-Z]{1,2}[0-9][0-9A-Z]?\s?[0-9][A-Z]{2}$/i
  return re.test(postcode.trim())
}

// Validate email
export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Truncate text
export const truncate = (str, maxLen = 120) => {
  if (str.length <= maxLen) return str
  return str.slice(0, maxLen).trim() + '…'
}

// Star rating display
export const getStars = (rating) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return { full, half, empty: 5 - full - (half ? 1 : 0) }
}

// Debounce
export const debounce = (fn, delay) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// Clamp
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

// Status badge config
export const getStatusConfig = (status) => {
  const configs = {
    pending: { label: 'Pending', color: 'warning' },
    confirmed: { label: 'Confirmed', color: 'electric' },
    processing: { label: 'Processing', color: 'electric' },
    printing: { label: 'Printing', color: 'forge' },
    shipped: { label: 'Shipped', color: 'success' },
    delivered: { label: 'Delivered', color: 'success' },
    cancelled: { label: 'Cancelled', color: 'error' },
  }
  return configs[status] || { label: status, color: 'neutral' }
}

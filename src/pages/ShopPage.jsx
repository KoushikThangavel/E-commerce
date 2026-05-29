// ============================================
// Shop Page – product catalog with filtering
// ============================================

import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, ChevronDown, Grid2X2, LayoutList } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from '../components/catalog/ProductCard'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'newest', label: 'Newest' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'all')
  const [sort, setSort] = useState('featured')
  const [filterOpen, setFilterOpen] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 200])
  const [materialFilter, setMaterialFilter] = useState([])
  const [newOnly, setNewOnly] = useState(searchParams.get('filter') === 'new')

  // Sync search param to state
  useEffect(() => {
    const q = searchParams.get('search')
    if (q) setSearch(q)
  }, [searchParams])

  const materials = [...new Set(PRODUCTS.map(p => p.material))]

  const filtered = useMemo(() => {
    let result = [...PRODUCTS]

    // Category
    if (category !== 'all') {
      result = result.filter(p => p.category === category)
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.category.includes(q)
      )
    }

    // Price range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Material
    if (materialFilter.length > 0) {
      result = result.filter(p => materialFilter.includes(p.material))
    }

    // New only
    if (newOnly) {
      result = result.filter(p => p.new)
    }

    // Sort
    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'newest': result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0)); break
      default: result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [search, category, sort, priceRange, materialFilter, newOnly])

  const toggleMaterial = (mat) => {
    setMaterialFilter(prev =>
      prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
    )
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setPriceRange([0, 200])
    setMaterialFilter([])
    setNewOnly(false)
    setSort('featured')
    setSearchParams({})
  }

  const hasActiveFilters = search || category !== 'all' || materialFilter.length > 0 || newOnly || priceRange[0] > 0 || priceRange[1] < 200

  return (
    <main className="page">
      {/* Page header */}
      <div style={{
        background: 'var(--surface-1)',
        borderBottom: '1px solid var(--surface-border)',
        padding: 'var(--space-8) 0',
      }}>
        <div className="container">
          <h1 style={{ marginBottom: 'var(--space-2)' }}>Shop</h1>
          <p style={{ color: 'var(--ink-40)' }}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {/* Search + Controls bar */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-3)',
          marginBottom: 'var(--space-6)',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-40)' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products…"
              className="form-input"
              style={{ paddingLeft: 38 }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)' }}>
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="form-input"
            style={{ width: 'auto', minWidth: 180 }}
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Filter toggle */}
          <button
            onClick={() => setFilterOpen(v => !v)}
            className="btn btn-secondary"
            style={{ gap: 8 }}
          >
            <SlidersHorizontal size={16} />
            Filters
            {hasActiveFilters && (
              <span style={{
                width: 18, height: 18,
                background: 'var(--forge)',
                borderRadius: '50%',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>!</span>
            )}
          </button>

          {hasActiveFilters && (
            <button onClick={clearFilters} className="btn-ghost" style={{ color: 'var(--error)', fontSize: '0.85rem' }}>
              <X size={14} /> Clear all
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'flex-start' }}>
          {/* Sidebar filters */}
          {filterOpen && (
            <aside style={{
              width: 240,
              flexShrink: 0,
              background: 'var(--surface-1)',
              border: '1px solid var(--surface-border)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-5)',
              position: 'sticky',
              top: 'calc(var(--nav-height) + 16px)',
            }}>
              {/* Category filter */}
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <h5 style={{ marginBottom: 'var(--space-3)', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-40)' }}>
                  Category
                </h5>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-md)',
                      background: category === cat.id ? 'var(--forge-glow)' : 'transparent',
                      color: category === cat.id ? 'var(--forge)' : 'var(--ink-20)',
                      border: category === cat.id ? '1px solid rgba(255,77,28,0.3)' : '1px solid transparent',
                      fontWeight: category === cat.id ? 600 : 400,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                      marginBottom: 2,
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Price range */}
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <h5 style={{ marginBottom: 'var(--space-3)', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-40)' }}>
                  Price Range
                </h5>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--ink-20)', marginBottom: 8 }}>
                  <span>£{priceRange[0]}</span>
                  <span>£{priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min={0} max={200}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  style={{ width: '100%', accentColor: 'var(--forge)' }}
                />
              </div>

              {/* Material filter */}
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <h5 style={{ marginBottom: 'var(--space-3)', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-40)' }}>
                  Material
                </h5>
                {materials.map(mat => (
                  <label key={mat} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '6px 0',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    color: 'var(--ink-20)',
                  }}>
                    <input
                      type="checkbox"
                      checked={materialFilter.includes(mat)}
                      onChange={() => toggleMaterial(mat)}
                      style={{ accentColor: 'var(--forge)' }}
                    />
                    {mat}
                  </label>
                ))}
              </div>

              {/* New only */}
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: '0.9rem', color: 'var(--ink-20)' }}>
                <input
                  type="checkbox"
                  checked={newOnly}
                  onChange={e => setNewOnly(e.target.checked)}
                  style={{ accentColor: 'var(--forge)' }}
                />
                New arrivals only
              </label>
            </aside>
          )}

          {/* Product grid */}
          <div style={{ flex: 1 }}>
            {/* Category pills */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.83rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    background: category === cat.id ? 'var(--forge)' : 'var(--surface-2)',
                    color: category === cat.id ? 'white' : 'var(--ink-20)',
                    border: '1px solid',
                    borderColor: category === cat.id ? 'var(--forge)' : 'var(--surface-border)',
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Search size={28} />
                </div>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
                <button onClick={clearFilters} className="btn btn-secondary">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid-products">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

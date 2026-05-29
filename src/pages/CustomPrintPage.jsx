// ============================================
// Custom 3D Print Page – file upload + quote
// ============================================

import React, { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Upload, File, X, AlertCircle, Check, Info,
  ChevronRight, Layers, Palette, Ruler, MessageSquare,
  DollarSign, Zap, Clock, Package
} from 'lucide-react'
import { MATERIALS, COLOURS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { estimateCustomPrice, formatPrice, generateCartId } from '../utils/helpers'

const COMPLEXITY_OPTIONS = [
  { id: 'simple', label: 'Simple', desc: 'Basic shapes, minimal overhangs', icon: '◻' },
  { id: 'moderate', label: 'Moderate', desc: 'Some detail, moderate overhangs', icon: '◈' },
  { id: 'complex', label: 'Complex', desc: 'High detail, many overhangs', icon: '◆' },
  { id: 'extreme', label: 'Extreme', desc: 'Intricate lattices, maximum detail', icon: '✦' },
]

const INFILL_OPTIONS = [
  { value: 15, label: '15% – Minimal' },
  { value: 20, label: '20% – Standard' },
  { value: 40, label: '40% – Strong' },
  { value: 60, label: '60% – Heavy Duty' },
  { value: 100, label: '100% – Solid' },
]

const ACCEPTED_FORMATS = ['.stl', '.obj', '.3mf', '.step', '.stp']
const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

export default function CustomPrintPage() {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { toast } = useToast()
  const fileInputRef = useRef()

  const [file, setFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [fileError, setFileError] = useState('')

  const [material, setMaterial] = useState('pla')
  const [colour, setColour] = useState('black')
  const [complexity, setComplexity] = useState('moderate')
  const [infill, setInfill] = useState(20)
  const [notes, setNotes] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [dimensions, setDimensions] = useState({ width: 10, height: 10, depth: 10 })
  const [finish, setFinish] = useState('standard') // standard | sanded | painted

  const estimate = estimateCustomPrice({ material, complexity, dimensions })
  const totalEstimate = estimate.estimated * quantity

  const selectedMaterial = MATERIALS.find(m => m.id === material)
  const selectedColour = COLOURS.find(c => c.id === colour)

  const validateFile = (f) => {
    if (!f) return 'Please select a file'
    const ext = '.' + f.name.split('.').pop().toLowerCase()
    if (!ACCEPTED_FORMATS.includes(ext)) {
      return `Unsupported format. Please upload: ${ACCEPTED_FORMATS.join(', ')}`
    }
    if (f.size > MAX_FILE_SIZE) {
      return `File too large. Maximum size is 50MB (yours: ${(f.size / 1024 / 1024).toFixed(1)}MB)`
    }
    return ''
  }

  const handleFile = (f) => {
    const err = validateFile(f)
    setFileError(err)
    if (!err) setFile(f)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFile(dropped)
  }, [])

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true) }
  const handleDragLeave = () => setDragOver(false)

  const handleAddToCart = () => {
    if (!file) {
      toast.error('Please upload a 3D model file first')
      return
    }

    const cartItem = {
      cartId: generateCartId('custom', { material, colour, complexity }),
      productId: `custom_${Date.now()}`,
      isCustom: true,
      name: `Custom Print – ${file.name}`,
      price: parseFloat(totalEstimate.toFixed(2)),
      image: null,
      material: selectedMaterial.name,
      colour: selectedColour.name,
      quantity: 1, // Custom jobs are added once (qty is baked into price)
      customDetails: {
        fileName: file.name,
        fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        material,
        colour,
        complexity,
        infill,
        dimensions,
        finish,
        notes,
        quantity,
      }
    }

    addItem(cartItem)
    toast.success('Custom print job added to cart!')
    navigate('/cart')
  }

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`
  }

  return (
    <main className="page">
      {/* Header */}
      <div style={{
        background: 'var(--surface-1)',
        borderBottom: '1px solid var(--surface-border)',
        padding: 'var(--space-10) 0',
      }}>
        <div className="container">
          <div className="section-label">Custom Printing Service</div>
          <h1 style={{ marginBottom: 'var(--space-3)' }}>Upload Your Design</h1>
          <p style={{ maxWidth: 540 }}>
            Upload your 3D model file, configure your print settings, and get an instant price estimate.
            We support STL, OBJ, 3MF, and STEP formats.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-8)', alignItems: 'flex-start' }}>

          {/* Left: Configuration */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>

            {/* STEP 1: Upload */}
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)' }}>
                <div style={{ width: 28, height: 28, background: 'var(--forge)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white' }}>1</div>
                <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Upload Your File</h3>
              </div>

              {!file ? (
                <div
                  className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  style={{ cursor: 'pointer' }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_FORMATS.join(',')}
                    onChange={e => handleFile(e.target.files[0])}
                    style={{ display: 'none' }}
                  />
                  <div style={{
                    width: 56, height: 56,
                    background: 'var(--forge-glow)',
                    border: '1px solid rgba(255,77,28,0.3)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto var(--space-4)',
                    color: 'var(--forge)',
                  }}>
                    <Upload size={24} />
                  </div>
                  <h4 style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-display)' }}>Drop your file here</h4>
                  <p style={{ fontSize: '0.88rem', marginBottom: 'var(--space-3)' }}>or click to browse your files</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
                    {ACCEPTED_FORMATS.map(fmt => (
                      <span key={fmt} style={{ fontSize: '0.75rem', background: 'var(--surface-3)', padding: '2px 8px', borderRadius: 4, color: 'var(--ink-40)', border: '1px solid var(--surface-border)', fontWeight: 600, textTransform: 'uppercase' }}>
                        {fmt.replace('.', '')}
                      </span>
                    ))}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginTop: 8 }}>Max file size: 50MB</p>
                </div>
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 'var(--space-4)',
                  background: 'rgba(0,200,117,0.08)',
                  border: '1px solid rgba(0,200,117,0.25)',
                  borderRadius: 'var(--radius-lg)',
                }}>
                  <div style={{
                    width: 44, height: 44,
                    background: 'rgba(0,200,117,0.15)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <File size={22} color="var(--success)" />
                  </div>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--white)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-40)', marginTop: 2 }}>
                      {formatFileSize(file.size)} · {file.name.split('.').pop().toUpperCase()} file
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={18} color="var(--success)" />
                    <button
                      onClick={() => setFile(null)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-40)', display: 'flex' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              )}

              {fileError && (
                <div style={{ marginTop: 'var(--space-3)', display: 'flex', gap: 8, color: 'var(--error)', fontSize: '0.88rem' }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} /> {fileError}
                </div>
              )}
            </div>

            {/* STEP 2: Material */}
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)' }}>
                <div style={{ width: 28, height: 28, background: 'var(--forge)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white' }}>2</div>
                <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Choose Material</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
                {MATERIALS.map(mat => (
                  <button
                    key={mat.id}
                    onClick={() => setMaterial(mat.id)}
                    style={{
                      padding: 'var(--space-4)',
                      borderRadius: 'var(--radius-lg)',
                      border: `1px solid ${material === mat.id ? 'var(--forge)' : 'var(--surface-border)'}`,
                      background: material === mat.id ? 'var(--forge-glow)' : 'var(--surface-2)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, borderRadius: 3, background: mat.color }} />
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: material === mat.id ? 'var(--forge)' : 'var(--white)' }}>
                          {mat.name}
                        </span>
                      </div>
                      {material === mat.id && <Check size={14} color="var(--forge)" />}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--ink-40)', lineHeight: 1.4, margin: 0 }}>{mat.desc}</p>
                    <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--ink-60)' }}>
                      {mat.priceMultiplier === 1 ? 'Base price' : `${mat.priceMultiplier}× base`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 3: Colour */}
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)' }}>
                <div style={{ width: 28, height: 28, background: 'var(--forge)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white' }}>3</div>
                <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Select Colour</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {COLOURS.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setColour(c.id)}
                    title={c.name}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      padding: '10px 12px',
                      background: 'transparent',
                      border: `1px solid ${colour === c.id ? 'var(--forge)' : 'var(--surface-border)'}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: c.hex, border: '2px solid rgba(255,255,255,0.15)', position: 'relative' }}>
                      {colour === c.id && (
                        <div style={{ position: 'absolute', inset: -3, border: '2px solid var(--forge)', borderRadius: '50%' }} />
                      )}
                    </div>
                    <span style={{ fontSize: '0.7rem', color: colour === c.id ? 'var(--forge)' : 'var(--ink-40)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {c.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 4: Dimensions */}
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-5)' }}>
                <div style={{ width: 28, height: 28, background: 'var(--forge)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white' }}>4</div>
                <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>Dimensions & Settings</h3>
              </div>

              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Print Size (cm)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
                  {[
                    { key: 'width', label: 'Width' },
                    { key: 'height', label: 'Height' },
                    { key: 'depth', label: 'Depth' },
                  ].map(({ key, label }) => (
                    <div key={key} className="form-group">
                      <label className="form-label" style={{ fontSize: '0.75rem' }}>{label}</label>
                      <input
                        type="number"
                        min={1}
                        max={300}
                        value={dimensions[key]}
                        onChange={e => setDimensions(p => ({ ...p, [key]: Math.max(1, Math.min(300, Number(e.target.value))) }))}
                        className="form-input"
                      />
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginTop: 8 }}>Max print bed: 300 × 300 × 400 cm</p>
              </div>

              {/* Infill */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Infill Density
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {INFILL_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setInfill(opt.value)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                        background: infill === opt.value ? 'var(--forge)' : 'var(--surface-2)',
                        color: infill === opt.value ? 'white' : 'var(--ink-40)',
                        border: `1px solid ${infill === opt.value ? 'var(--forge)' : 'var(--surface-border)'}`,
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Model Complexity
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)' }}>
                  {COMPLEXITY_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setComplexity(opt.id)}
                      style={{
                        padding: 'var(--space-3)',
                        borderRadius: 'var(--radius-md)',
                        border: `1px solid ${complexity === opt.id ? 'var(--forge)' : 'var(--surface-border)'}`,
                        background: complexity === opt.id ? 'var(--forge-glow)' : 'var(--surface-2)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <span style={{ fontSize: '1.1rem' }}>{opt.icon}</span>
                        <span style={{ fontWeight: 600, fontSize: '0.88rem', color: complexity === opt.id ? 'var(--forge)' : 'var(--white)' }}>{opt.label}</span>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--ink-40)', margin: 0, lineHeight: 1.4 }}>{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Surface Finish
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { id: 'standard', label: 'Standard' },
                    { id: 'sanded', label: 'Sanded (+£8)' },
                    { id: 'painted', label: 'Painted (+£15)' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setFinish(opt.id)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: `1px solid ${finish === opt.id ? 'var(--forge)' : 'var(--surface-border)'}`,
                        background: finish === opt.id ? 'var(--forge)' : 'var(--surface-2)',
                        color: finish === opt.id ? 'white' : 'var(--ink-40)',
                        transition: 'all 0.15s',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Quantity
                </div>
                <div className="qty-control" style={{ width: 'fit-content' }}>
                  <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}><span>−</span></button>
                  <span className="qty-value">{quantity}</span>
                  <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}><span>+</span></button>
                </div>
                {quantity >= 5 && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--electric)', marginTop: 6 }}>
                    🎉 5+ units: contact us for bulk pricing!
                  </p>
                )}
              </div>

              {/* Notes */}
              <div className="form-group">
                <label className="form-label">Additional Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Any special requirements, preferred layer height, support preferences, colour references..."
                  className="form-input"
                  rows={4}
                  style={{ resize: 'vertical' }}
                />
                <span className="form-hint">Our team will review your notes before production</span>
              </div>
            </div>
          </div>

          {/* Right: Price estimate sticky panel */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 16px)' }}>
            <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ marginBottom: 'var(--space-5)', fontFamily: 'var(--font-display)' }}>Price Estimate</h3>

              {/* Price display */}
              <div style={{
                background: 'linear-gradient(135deg, var(--surface-2) 0%, rgba(255,77,28,0.05) 100%)',
                border: '1px solid var(--surface-border)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-5)',
                textAlign: 'center',
                marginBottom: 'var(--space-5)',
              }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-40)', marginBottom: 6 }}>Estimated price per unit</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.2rem', color: 'var(--forge)' }}>
                  {formatPrice(estimate.estimated)}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginTop: 4 }}>
                  Range: {formatPrice(estimate.min)} – {formatPrice(estimate.max)}
                </div>
                {quantity > 1 && (
                  <div style={{
                    marginTop: 12,
                    padding: '8px 16px',
                    background: 'var(--surface-3)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}>
                    {quantity}× = <span style={{ color: 'var(--forge)' }}>{formatPrice(totalEstimate)}</span>
                  </div>
                )}
              </div>

              {/* Breakdown */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-60)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
                  Price Breakdown
                </div>
                {[
                  { label: 'Material cost', value: formatPrice(estimate.breakdown.material) },
                  { label: 'Complexity charge', value: formatPrice(estimate.breakdown.complexity) },
                  { label: 'Setup fee', value: formatPrice(estimate.breakdown.setup) },
                  finish === 'sanded' ? { label: 'Sanding', value: '£8.00' } : null,
                  finish === 'painted' ? { label: 'Painting', value: '£15.00' } : null,
                ].filter(Boolean).map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: '0.84rem', borderBottom: '1px solid var(--surface-border)' }}>
                    <span style={{ color: 'var(--ink-40)' }}>{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Config summary */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-60)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
                  Your Configuration
                </div>
                {[
                  { icon: <Layers size={13} />, label: 'Material', value: selectedMaterial?.name },
                  { icon: <Palette size={13} />, label: 'Colour', value: selectedColour?.name },
                  { icon: <Ruler size={13} />, label: 'Size', value: `${dimensions.width}×${dimensions.height}×${dimensions.depth} cm` },
                  { icon: <Zap size={13} />, label: 'Infill', value: `${infill}%` },
                  { icon: <Package size={13} />, label: 'Finish', value: finish.charAt(0).toUpperCase() + finish.slice(1) },
                  { icon: <Clock size={13} />, label: 'Turnaround', value: '3–7 working days' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', fontSize: '0.82rem' }}>
                    <span style={{ display: 'flex', gap: 6, alignItems: 'center', color: 'var(--ink-40)' }}>{item.icon} {item.label}</span>
                    <span style={{ fontWeight: 600, color: 'var(--white)' }}>{item.value || '–'}</span>
                  </div>
                ))}
              </div>

              <div style={{
                display: 'flex',
                gap: 6,
                background: 'var(--electric-glow)',
                border: '1px solid rgba(0,212,255,0.2)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-3)',
                marginBottom: 'var(--space-5)',
                fontSize: '0.78rem',
                color: 'var(--electric)',
              }}>
                <Info size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                This is an estimate. Final price confirmed after file review. We'll contact you within 24 hours.
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!file || !!fileError}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Upload size={16} /> Add to Cart
              </button>

              {!file && (
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-60)', textAlign: 'center', marginTop: 8 }}>
                  Upload your file to proceed
                </p>
              )}
            </div>

            {/* Accepted formats info */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-40)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Accepted Formats
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['STL', 'OBJ', '3MF', 'STEP', 'STP'].map(fmt => (
                  <span key={fmt} className="badge badge-neutral">{fmt}</span>
                ))}
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginTop: 'var(--space-3)', lineHeight: 1.5 }}>
                Not sure about your file? Email it to us at{' '}
                <a href="mailto:custom@formforge3d.co.uk" style={{ color: 'var(--forge)' }}>custom@formforge3d.co.uk</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

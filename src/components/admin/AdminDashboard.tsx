'use client'
import { useAdmin } from '@/lib/adminStore'
import { CATEGORIES } from '@/lib/products'
import { formatPrice } from '@/lib/utils'
import { Product } from '@/types'
import { Edit3, ImagePlus, LogOut, Package, Plus, Save, Settings, Tag, ToggleLeft, ToggleRight, Trash2, X } from 'lucide-react'
import React, { useState } from 'react'

type Tab = 'products' | 'promos' | 'settings'

const EMPTY_FORM = {
  name: '', brand: '', category: 'Ropa', price: 0, oldPrice: undefined as number | undefined,
  emoji: '🛍️', badge: undefined as 'promo' | 'new' | 'agotado' | undefined,
  stock: true, colors: '', sizes: '', description: '', images: [] as string[],
}

export default function AdminDashboard() {
  const {
    products, logout, toggleStock, updateProduct, addProduct, deleteProduct,
    whatsappNumber, storeName, promoActive, setWhatsapp, setStoreName, setPromo,
  } = useAdmin()

  const [tab, setTab] = useState<Tab>('products')
  const [editing, setEditing] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Partial<Product> & { colorsStr?: string; sizesStr?: string }>({})
  const [showNewForm, setShowNewForm] = useState(false)
  const [newForm, setNewForm] = useState({ ...EMPTY_FORM })
  const [waInput, setWaInput] = useState(whatsappNumber)
  const [nameInput, setNameInput] = useState(storeName)
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null)
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null)

  function startEdit(p: Product) {
    setEditing(p.id)
    setEditForm({
      name: p.name, brand: p.brand, category: p.category,
      price: p.price, oldPrice: p.oldPrice, emoji: p.emoji,
      badge: p.badge, description: p.description,
      colorsStr: p.colors.join(', '),
      sizesStr: p.sizes.join(', '),
      images: p.images,
    })
  }

  function saveEdit(id: number) {
    updateProduct(id, {
      ...editForm,
      colors: editForm.colorsStr ? editForm.colorsStr.split(',').map(s => s.trim()).filter(Boolean) : [],
      sizes: editForm.sizesStr ? editForm.sizesStr.split(',').map(s => s.trim()).filter(Boolean) : [],
    })
    setEditing(null)
  }

  function handleAddProduct() {
    if (!newForm.name.trim() || !newForm.price) return
    addProduct({
      name: newForm.name, brand: newForm.brand, category: newForm.category,
      price: newForm.price, oldPrice: newForm.oldPrice || undefined,
      emoji: newForm.emoji || '🛍️', badge: newForm.badge,
      stock: newForm.stock, description: newForm.description,
      colors: newForm.colors.split(',').map(s => s.trim()).filter(Boolean),
      sizes: newForm.sizes.split(',').map(s => s.trim()).filter(Boolean),
      images: newForm.images,
    })
    setNewForm({ ...EMPTY_FORM })
    setShowNewForm(false)
  }

  function handleNewImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string
        setNewForm(prev => ({ ...prev, images: [...prev.images, dataUrl] }))
      }
      reader.readAsDataURL(file)
    })
  }

  function handleEditImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string
        setEditForm(prev => ({ ...prev, images: [...(prev.images || []), dataUrl] }))
      }
      reader.readAsDataURL(file)
    })
  }

  const TABS = [
    { id: 'products' as Tab, label: 'Productos', icon: Package },
    { id: 'promos' as Tab, label: 'Promociones', icon: Tag },
    { id: 'settings' as Tab, label: 'Ajustes', icon: Settings },
  ]

  const inputCls = 'w-full border border-brand-gray2 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand-black font-sans transition-colors'
  const labelCls = 'text-xs font-bold tracking-widest uppercase text-brand-gray3 block mb-1'

  return (
    <div className="min-h-screen bg-brand-gray">
      <header className="bg-brand-black text-white px-6 py-4 flex justify-between items-center">
        <div className="font-display font-extrabold text-lg">◆ Admin Panel</div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-white/60 hover:text-white text-sm transition-colors">← Ver tienda</a>
          <button onClick={logout} className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors bg-transparent border-none cursor-pointer font-sans">
            <LogOut size={15} /> Salir
          </button>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total productos', value: products.length },
            { label: 'En stock', value: products.filter(p => p.stock).length },
            { label: 'Agotados', value: products.filter(p => !p.stock).length },
            { label: 'Con promo', value: products.filter(p => p.badge === 'promo').length },
          ].map((s) => (
            <div key={s.label} className="bg-brand-white border border-brand-gray2 rounded-2xl p-5">
              <p className="text-xs text-brand-gray3 mb-1 uppercase tracking-wide">{s.label}</p>
              <p className="font-display text-3xl font-extrabold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border font-sans
                ${tab === id ? 'bg-brand-black text-white border-brand-black' : 'bg-brand-white text-brand-gray3 border-brand-gray2 hover:border-brand-gray3'}`}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Products tab */}
        {tab === 'products' && (
          <div className="flex flex-col gap-3">
            {/* Botón nuevo producto */}
            <div className="flex justify-end">
              <button
                onClick={() => { setShowNewForm(!showNewForm); setEditing(null) }}
                className="flex items-center gap-2 bg-brand-black text-white px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer border-none font-sans hover:opacity-80 transition-opacity"
              >
                <Plus size={15} /> Nuevo producto
              </button>
            </div>

            {/* Formulario nuevo producto */}
            {showNewForm && (
              <div className="bg-brand-white border-2 border-brand-black rounded-2xl p-6">
                <h3 className="font-display font-bold text-lg mb-5">Agregar nuevo producto</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Nombre *</label>
                    <input className={inputCls} placeholder="Ej: Camiseta Básica" value={newForm.name} onChange={e => setNewForm({ ...newForm, name: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Marca</label>
                    <input className={inputCls} placeholder="Ej: Nike" value={newForm.brand} onChange={e => setNewForm({ ...newForm, brand: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Categoría</label>
                    <select className={inputCls} value={newForm.category} onChange={e => setNewForm({ ...newForm, category: e.target.value })}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Emoji</label>
                    <input className={inputCls} placeholder="🛍️" value={newForm.emoji} onChange={e => setNewForm({ ...newForm, emoji: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Precio *</label>
                    <input type="number" className={inputCls} placeholder="89000" value={newForm.price || ''} onChange={e => setNewForm({ ...newForm, price: Number(e.target.value) })} />
                  </div>
                  <div>
                    <label className={labelCls}>Precio anterior (promo)</label>
                    <input type="number" className={inputCls} placeholder="120000" value={newForm.oldPrice || ''} onChange={e => setNewForm({ ...newForm, oldPrice: Number(e.target.value) || undefined })} />
                  </div>
                  <div>
                    <label className={labelCls}>Badge</label>
                    <select className={inputCls} value={newForm.badge || ''} onChange={e => setNewForm({ ...newForm, badge: (e.target.value || undefined) as typeof newForm.badge })}>
                      <option value="">Sin badge</option>
                      <option value="new">Nuevo</option>
                      <option value="promo">Promo</option>
                      <option value="agotado">Agotado</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Stock inicial</label>
                    <select className={inputCls} value={newForm.stock ? 'true' : 'false'} onChange={e => setNewForm({ ...newForm, stock: e.target.value === 'true' })}>
                      <option value="true">En stock</option>
                      <option value="false">Agotado</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Colores (separados por coma)</label>
                    <input className={inputCls} placeholder="Negro, Blanco, Rojo" value={newForm.colors} onChange={e => setNewForm({ ...newForm, colors: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Tallas (separadas por coma)</label>
                    <input className={inputCls} placeholder="XS, S, M, L, XL" value={newForm.sizes} onChange={e => setNewForm({ ...newForm, sizes: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Descripción</label>
                    <textarea rows={2} className={inputCls + ' resize-none'} placeholder="Describe el producto..." value={newForm.description} onChange={e => setNewForm({ ...newForm, description: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Fotos del producto</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {newForm.images.map((img, i) => (
                        <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-brand-gray2">
                          <img src={img} alt="" className="w-full h-full object-cover" />
                          <button type="button" onClick={() => setNewForm(prev => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))} className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center cursor-pointer border-none p-0">
                            <X size={9} />
                          </button>
                        </div>
                      ))}
                      <label className="w-20 h-20 rounded-xl border-2 border-dashed border-brand-gray2 flex flex-col items-center justify-center cursor-pointer hover:border-brand-black transition-colors gap-1">
                        <input type="file" accept="image/*" multiple className="hidden" onChange={handleNewImageUpload} />
                        <ImagePlus size={18} className="text-brand-gray3" />
                        <span className="text-[10px] text-brand-gray3">Agregar</span>
                      </label>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex gap-3">
                    <button onClick={handleAddProduct} className="flex items-center gap-2 bg-brand-black text-white px-5 py-2 rounded-full text-sm font-semibold cursor-pointer border-none font-sans hover:opacity-80 transition-opacity">
                      <Plus size={13} /> Agregar producto
                    </button>
                    <button onClick={() => setShowNewForm(false)} className="flex items-center gap-2 bg-transparent border border-brand-gray2 text-brand-gray3 px-4 py-2 rounded-full text-sm font-semibold cursor-pointer hover:border-brand-gray3 transition-colors font-sans">
                      <X size={13} /> Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Lista de productos */}
            {products.map((p) => (
              <div key={p.id} className="bg-brand-white border border-brand-gray2 rounded-2xl p-5">
                {editing === p.id ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Nombre</label>
                      <input className={inputCls} value={editForm.name || ''} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Marca</label>
                      <input className={inputCls} value={editForm.brand || ''} onChange={e => setEditForm({ ...editForm, brand: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Categoría</label>
                      <select className={inputCls} value={editForm.category || 'Ropa'} onChange={e => setEditForm({ ...editForm, category: e.target.value })}>
                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Emoji</label>
                      <input className={inputCls} value={editForm.emoji || ''} onChange={e => setEditForm({ ...editForm, emoji: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Precio</label>
                      <input type="number" className={inputCls} value={editForm.price || ''} onChange={e => setEditForm({ ...editForm, price: Number(e.target.value) })} />
                    </div>
                    <div>
                      <label className={labelCls}>Precio anterior (promo)</label>
                      <input type="number" className={inputCls} value={editForm.oldPrice || ''} onChange={e => setEditForm({ ...editForm, oldPrice: Number(e.target.value) || undefined })} />
                    </div>
                    <div>
                      <label className={labelCls}>Badge</label>
                      <select className={inputCls} value={editForm.badge || ''} onChange={e => setEditForm({ ...editForm, badge: (e.target.value || undefined) as Product['badge'] })}>
                        <option value="">Sin badge</option>
                        <option value="new">Nuevo</option>
                        <option value="promo">Promo</option>
                        <option value="agotado">Agotado</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Colores (separados por coma)</label>
                      <input className={inputCls} value={editForm.colorsStr || ''} onChange={e => setEditForm({ ...editForm, colorsStr: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Tallas (separadas por coma)</label>
                      <input className={inputCls} value={editForm.sizesStr || ''} onChange={e => setEditForm({ ...editForm, sizesStr: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelCls}>Descripción</label>
                      <textarea rows={2} className={inputCls + ' resize-none'} value={editForm.description || ''} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelCls}>Fotos del producto</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {(editForm.images || []).map((img, i) => (
                          <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-brand-gray2">
                            <img src={img} alt="" className="w-full h-full object-cover" />
                            <button type="button" onClick={() => setEditForm(prev => ({ ...prev, images: (prev.images || []).filter((_, idx) => idx !== i) }))} className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center cursor-pointer border-none p-0">
                              <X size={9} />
                            </button>
                          </div>
                        ))}
                        <label className="w-20 h-20 rounded-xl border-2 border-dashed border-brand-gray2 flex flex-col items-center justify-center cursor-pointer hover:border-brand-black transition-colors gap-1">
                          <input type="file" accept="image/*" multiple className="hidden" onChange={handleEditImageUpload} />
                          <ImagePlus size={18} className="text-brand-gray3" />
                          <span className="text-[10px] text-brand-gray3">Agregar</span>
                        </label>
                      </div>
                    </div>
                    <div className="md:col-span-2 flex gap-3">
                      <button onClick={() => saveEdit(p.id)} className="flex items-center gap-2 bg-brand-green text-white px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none font-sans hover:opacity-85 transition-opacity">
                        <Save size={13} /> Guardar
                      </button>
                      <button onClick={() => setEditing(null)} className="flex items-center gap-2 bg-transparent border border-brand-gray2 text-brand-gray3 px-4 py-2 rounded-full text-sm font-semibold cursor-pointer hover:border-brand-gray3 transition-colors font-sans">
                        <X size={13} /> Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-brand-gray rounded-xl flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
                        {p.images && p.images.length > 0
                          ? <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          : p.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-bold text-sm truncate">{p.name}</p>
                        <p className="text-xs text-brand-gray3">{p.brand} · {p.category} · {formatPrice(p.price)}{p.oldPrice ? <span className="line-through ml-1 opacity-60">{formatPrice(p.oldPrice)}</span> : null}</p>
                        <p className="text-xs text-brand-gray3 truncate">{p.colors.join(', ')}{p.sizes.length > 0 ? ` · Tallas: ${p.sizes.join(', ')}` : ''}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
                        <button onClick={() => setExpandedProduct(expandedProduct === p.id ? null : p.id)} className="flex items-center gap-1.5 border border-brand-gray2 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer hover:border-brand-black transition-colors bg-transparent font-sans">
                          {expandedProduct === p.id ? 'Ocultar' : 'Ver detalles'}
                        </button>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.stock ? 'bg-brand-green-light text-brand-green' : 'bg-red-50 text-red-600'}`}>
                          {p.stock ? 'En stock' : 'Agotado'}
                        </span>
                        <button onClick={() => toggleStock(p.id)} className="bg-transparent border-none cursor-pointer text-brand-gray3 hover:text-brand-black transition-colors" title="Toggle stock">
                          {p.stock ? <ToggleRight size={26} className="text-brand-green" /> : <ToggleLeft size={26} />}
                        </button>
                        <button onClick={() => startEdit(p)} className="flex items-center gap-1.5 border border-brand-gray2 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer hover:border-brand-black transition-colors bg-transparent font-sans">
                          <Edit3 size={11} /> Editar
                        </button>
                        {confirmDelete === p.id ? (
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => deleteProduct(p.id)} className="flex items-center gap-1.5 bg-red-600 text-white border-none rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer hover:bg-red-700 transition-colors font-sans">
                              Confirmar
                            </button>
                            <button onClick={() => setConfirmDelete(null)} className="flex items-center bg-transparent border border-brand-gray2 rounded-xl px-2 py-1.5 text-xs cursor-pointer hover:border-brand-gray3 transition-colors font-sans">
                              <X size={11} />
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => setConfirmDelete(p.id)} className="flex items-center gap-1.5 border border-red-200 text-red-500 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer hover:border-red-400 transition-colors bg-transparent font-sans">
                            <Trash2 size={11} /> Eliminar
                          </button>
                        )}
                      </div>
                    </div>
                    {expandedProduct === p.id && (
                      <div className="mt-4 pt-4 border-t border-brand-gray2 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className={labelCls}>Descripción</p>
                          <p className="text-sm text-brand-gray3 leading-relaxed">{p.description || 'Sin descripción'}</p>
                        </div>
                        <div>
                          <p className={labelCls}>Características</p>
                          <div className="flex flex-col gap-1 text-sm">
                            {p.badge && <span>Badge: <span className="font-semibold">{p.badge === 'new' ? 'Nuevo' : p.badge === 'promo' ? 'Promoción' : 'Agotado'}</span></span>}
                            {p.oldPrice && <span>Precio anterior: <span className="font-semibold">{formatPrice(p.oldPrice)}</span></span>}
                            {p.colors.length > 0 && <span>Colores: <span className="font-semibold">{p.colors.join(', ')}</span></span>}
                            {p.sizes.length > 0 && <span>Tallas: <span className="font-semibold">{p.sizes.join(', ')}</span></span>}
                            <span className="text-brand-gray3 text-xs">ID: #{p.id}</span>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <p className={labelCls}>Fotos del producto ({p.images?.length || 0})</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {p.images && p.images.length > 0 ? (
                              p.images.map((img, i) => (
                                <div key={i} className="w-24 h-24 rounded-xl overflow-hidden border border-brand-gray2">
                                  <img src={img} alt={`${p.name} ${i + 1}`} className="w-full h-full object-cover" />
                                </div>
                              ))
                            ) : (
                              <p className="text-xs text-brand-gray3 py-3">Sin fotos. Haz clic en <strong>Editar</strong> para agregar imágenes.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Promos tab */}
        {tab === 'promos' && (
          <div className="bg-brand-white border border-brand-gray2 rounded-2xl p-6">
            <h3 className="font-display font-bold text-lg mb-4">Banners Promocionales</h3>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Banner 40% Belleza', desc: 'Banner en la página principal de ofertas en belleza' },
                { label: 'Flash Sale Tecnología', desc: 'Descuentos especiales en tecnología' },
                { label: 'Envío gratis desde $100.000', desc: 'Banner de envío gratis' },
              ].map((promo, i) => (
                <div key={promo.label} className="flex items-center justify-between gap-4 p-4 border border-brand-gray2 rounded-xl">
                  <div>
                    <p className="font-semibold text-sm">{promo.label}</p>
                    <p className="text-xs text-brand-gray3 mt-0.5">{promo.desc}</p>
                  </div>
                  <button
                    onClick={() => i === 0 && setPromo(!promoActive)}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer border-none ${i === 0 && promoActive ? 'bg-brand-green' : 'bg-brand-gray2'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${i === 0 && promoActive ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings tab */}
        {tab === 'settings' && (
          <div className="bg-brand-white border border-brand-gray2 rounded-2xl p-6 flex flex-col gap-5 max-w-lg">
            <h3 className="font-display font-bold text-lg">Ajustes de la tienda</h3>
            <div>
              <label className={labelCls}>Nombre de la tienda</label>
              <input className="w-full border-[1.5px] border-brand-gray2 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand-black transition-colors font-sans" value={nameInput} onChange={e => setNameInput(e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Número de WhatsApp</label>
              <input className="w-full border-[1.5px] border-brand-gray2 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand-black transition-colors font-sans" value={waInput} onChange={e => setWaInput(e.target.value)} placeholder="+57 300 000 0000" />
              <p className="text-xs text-brand-gray3 mt-1">Incluye código de país ej: +57 3235806283</p>
            </div>
            <button onClick={() => { setWhatsapp(waInput); setStoreName(nameInput); alert('¡Cambios guardados!') }} className="self-start btn-primary">
              Guardar cambios
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

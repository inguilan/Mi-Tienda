'use client'
import { useState } from 'react'
import { useAdmin } from '@/lib/adminStore'
import AdminDashboard from '@/components/admin/AdminDashboard'
import { Eye, EyeOff, Lock } from 'lucide-react'

export default function AdminPage() {
  const { isAuthenticated, login } = useAdmin()
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    const ok = login(password)
    if (!ok) setError('Contraseña incorrecta.')
    else setError('')
  }

  if (isAuthenticated) return <AdminDashboard />

  return (
    <div className="min-h-screen bg-brand-gray flex items-center justify-center px-4">
      <div className="bg-brand-white border border-brand-gray2 rounded-3xl p-10 w-full max-w-sm shadow-sm">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 bg-brand-black rounded-2xl flex items-center justify-center">
            <Lock size={24} color="white" />
          </div>
        </div>
        <h1 className="font-display text-2xl font-extrabold text-center mb-1">Panel Admin</h1>
        <p className="text-sm text-brand-gray3 text-center mb-8">Ingresa tu contraseña para continuar</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative">
            <input
              type={showPwd ? 'text' : 'password'}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-[1.5px] border-brand-gray2 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-black transition-colors pr-11 font-sans"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-brand-gray3 hover:text-brand-black transition-colors"
            >
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button type="submit" className="btn-primary w-full justify-center">
            Ingresar →
          </button>
        </form>
      </div>
    </div>
  )
}

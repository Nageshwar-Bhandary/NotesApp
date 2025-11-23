import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from './AuthProvider'
import { useToast } from '../../components/Toast'

const Login = () => {
  const { login, loginWithGoogle } = useAuth()
  const { pushToast } = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.email, form.password)
      pushToast({ title: 'Welcome back!', description: 'Redirecting to dashboard.' })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    try {
      await loginWithGoogle()
      pushToast({ title: 'Signed in with Google' })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-accent/10 to-transparent px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card dark:bg-slate-900">
        <h1 className="text-2xl font-semibold">Login to Notes</h1>
        <p className="mt-2 text-sm text-slate-500">Organize every idea in one place.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium text-slate-600">Email</label>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-slate-900 placeholder:text-slate-500 focus:border-accent focus:outline-none dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:placeholder:text-slate-400"
              required
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Password</label>
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-slate-900 placeholder:text-slate-500 focus:border-accent focus:outline-none dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:placeholder:text-slate-400"
              required
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Continue'}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn-secondary mt-4 w-full"
        >
          Continue with Google
        </button>

        <p className="mt-4 text-center text-sm text-slate-500">
          Need an account?{' '}
          <Link to="/register" className="text-accent underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login


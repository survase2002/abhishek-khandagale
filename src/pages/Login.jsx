import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { emailIsValid, passwordIsValid } from '../utils/validation'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const submit = async (e) => {
    e.preventDefault(); setError('')
    if (!emailIsValid(form.email)) return setError('Please enter a valid email address.')
    if (!passwordIsValid(form.password)) return setError('Password must contain at least 8 characters.')
    try { setBusy(true); await login(form); navigate(location.state?.from?.pathname || '/dashboard', { replace: true }) }
    catch (err) { setError(err.response?.data?.message || err.message || 'Unable to sign in.') }
    finally { setBusy(false) }
  }
  return <section className="container-page flex min-h-[680px] items-center justify-center py-16"><div className="glass w-full max-w-md rounded-3xl p-7 sm:p-9 animate-rise">
    <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-blue-500/15 text-blue-300"><LockKeyhole size={27}/></div>
    <p className="eyebrow">Welcome back</p><h1 className="mt-2 text-3xl font-bold text-white">Sign in to your account</h1><p className="mt-2 text-sm text-slate-400">Enter your details to continue to your dashboard.</p>
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block text-sm font-medium text-slate-300">Email address<div className="relative mt-2"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11" type="email" name="email" placeholder="you@example.com" value={form.email} onChange={update} autoComplete="email" required/></div></label>
      <label className="block text-sm font-medium text-slate-300">Password<div className="relative mt-2"><LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11 pr-12" type={show ? 'text' : 'password'} name="password" placeholder="At least 8 characters" value={form.password} onChange={update} autoComplete="current-password" required/><button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white" aria-label="Toggle password visibility">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
      <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 text-slate-400"><input type="checkbox" name="remember" checked={form.remember} onChange={update} className="accent-blue-500"/> Remember me</label><button type="button" onClick={() => setError('Password reset requires a backend email service. Please contact the administrator.')} className="text-blue-300 hover:text-blue-200">Forgot password?</button></div>
      {error && <p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      <button disabled={busy} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
    <p className="mt-7 text-center text-sm text-slate-400">Don't have an account? <Link to="/register" className="font-semibold text-blue-300 hover:text-blue-200">Create one</Link></p>
    {import.meta.env.VITE_USE_DEMO_AUTH !== 'false' && <p className="mt-5 rounded-lg bg-amber-400/10 p-3 text-xs leading-5 text-amber-200/80">Demo mode: enter any valid email and a password with at least 8 characters. Connect a backend before production use.</p>}
  </div></section>
}
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, UserRound, Mail, LockKeyhole } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { emailIsValid, passwordIsValid } from '../utils/validation'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async (e) => {
    e.preventDefault(); setError('')
    if (form.name.trim().length < 2) return setError('Please enter your full name.')
    if (!emailIsValid(form.email)) return setError('Please enter a valid email address.')
    if (!passwordIsValid(form.password)) return setError('Password must contain at least 8 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    try { setBusy(true); await register(form); navigate('/dashboard', { replace: true }) }
    catch (err) { setError(err.response?.data?.message || err.message || 'Unable to create account.') }
    finally { setBusy(false) }
  }
  return <section className="container-page flex min-h-[700px] items-center justify-center py-14"><div className="glass w-full max-w-md rounded-3xl p-7 sm:p-9 animate-rise">
    <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/15 text-violet-300"><UserRound size={27}/></div>
    <p className="eyebrow">Join the community</p><h1 className="mt-2 text-3xl font-bold text-white">Create your account</h1><p className="mt-2 text-sm text-slate-400">It only takes a moment to get started.</p>
    <form onSubmit={submit} className="mt-7 space-y-4">
      <label className="block text-sm font-medium text-slate-300">Full name<div className="relative mt-2"><UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11" name="name" placeholder="Your full name" value={form.name} onChange={update} autoComplete="name" required/></div></label>
      <label className="block text-sm font-medium text-slate-300">Email address<div className="relative mt-2"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11" type="email" name="email" placeholder="you@example.com" value={form.email} onChange={update} autoComplete="email" required/></div></label>
      <label className="block text-sm font-medium text-slate-300">Password<div className="relative mt-2"><LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11 pr-12" type={show ? 'text' : 'password'} name="password" placeholder="At least 8 characters" value={form.password} onChange={update} autoComplete="new-password" required/><button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white" aria-label="Toggle password visibility">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
      <label className="block text-sm font-medium text-slate-300">Confirm password<div className="relative mt-2"><LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11" type={show ? 'text' : 'password'} name="confirm" placeholder="Re-enter your password" value={form.confirm} onChange={update} autoComplete="new-password" required/></div></label>
      {error && <p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-300">{error}</p>}
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? 'Creating account…' : 'Create account'}</button>
    </form>
    <p className="mt-6 text-center text-sm text-slate-400">Already registered? <Link to="/login" className="font-semibold text-blue-300 hover:text-blue-200">Sign in</Link></p>
    {import.meta.env.VITE_USE_DEMO_AUTH !== 'false' && <p className="mt-5 rounded-lg bg-amber-400/10 p-3 text-xs leading-5 text-amber-200/80">Demo mode: registration is stored only in the current browser session. A backend is required for real accounts.</p>}
  </div></section>
}
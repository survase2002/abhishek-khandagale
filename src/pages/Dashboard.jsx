import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { UserRound, Mail, ShieldCheck, Save } from 'lucide-react'

export default function Dashboard() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [saved, setSaved] = useState(false)
  return <section className="container-page py-16"><p className="eyebrow">Your account</p><h1 className="mt-2 text-4xl font-bold text-white">Dashboard</h1><p className="mt-3 text-slate-400">Welcome back, {user?.name || 'there'}.</p>
    <div className="mt-9 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <div className="glass rounded-2xl p-7"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl font-bold text-white">{(user?.name || 'U').charAt(0).toUpperCase()}</div><h2 className="mt-5 text-xl font-semibold text-white">{user?.name}</h2><p className="mt-1 text-sm text-slate-400">{user?.email}</p><div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-400/10 p-3 text-sm text-emerald-300"><ShieldCheck size={18}/> Signed in</div></div>
      <div className="glass rounded-2xl p-7"><h2 className="text-xl font-semibold text-white">Profile information</h2><p className="mt-1 text-sm text-slate-400">Review your account details.</p><label className="mt-7 block text-sm text-slate-300">Full name<div className="relative mt-2"><UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11" value={name} onChange={e => {setName(e.target.value);setSaved(false)}}/></div></label><label className="mt-5 block text-sm text-slate-300">Email address<div className="relative mt-2"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input className="field pl-11 opacity-70" value={user?.email || ''} readOnly/></div></label><button onClick={() => setSaved(true)} className="btn-primary mt-6"><Save size={16}/> Save changes</button>{saved && <p className="mt-3 text-sm text-emerald-300">Demo: profile name change shown locally only. Connect an API to save it permanently.</p>}</div>
    </div>
  </section>
}
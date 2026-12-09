import { ArrowRight, ShieldCheck, Zap, Smartphone, LockKeyhole, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const features = [
  { icon: ShieldCheck, title: 'Account security', text: 'A clean authentication flow designed with safer account access in mind.' },
  { icon: Zap, title: 'Simple experience', text: 'A focused interface that makes getting started quick and straightforward.' },
  { icon: Smartphone, title: 'Works everywhere', text: 'A responsive layout for desktop, tablet and mobile screens.' },
]
export default function Home() {
  const { user } = useAuth()
  return (
    <>
      <section className="container-page grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div className="animate-rise">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200"><span className="h-2 w-2 rounded-full bg-emerald-400"/> YOUR PERSONAL ACCOUNT SPACE</div>
          <p className="eyebrow mb-4">Welcome to Abhishek Khandagale</p>
          <h1 className="max-w-2xl text-5xl leading-[1.08] font-bold tracking-tight text-white sm:text-6xl">A smarter way to <span className="bg-gradient-to-r from-blue-300 to-violet-400 bg-clip-text text-transparent">manage your account.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">Sign in to access your personal dashboard, keep your profile up to date and enjoy a smooth experience across all your devices.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to={user ? '/dashboard' : '/register'} className="btn-primary">{user ? 'Open dashboard' : 'Get started'} <ArrowRight size={17}/></Link>
            <Link to="/contact" className="btn-secondary">Contact us</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400"><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400"/> Responsive design</span><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400"/> Easy to use</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms]">
          <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-blue-600/20 to-violet-600/20 blur-2xl"/>
          <div className="glass relative rounded-[28px] p-7 sm:p-9">
            <div className="mb-8 flex items-center justify-between"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div><span className="text-xs text-slate-500">PERSONAL SPACE</span></div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-xl shadow-blue-950/60"><LockKeyhole size={30}/></div>
            <h2 className="mt-6 text-center text-2xl font-bold text-white">Welcome aboard</h2><p className="mt-2 text-center text-sm text-slate-400">Your space. Your profile. Your control.</p>
            <div className="mt-8 space-y-3"><div className="rounded-xl border border-white/5 bg-white/[.035] p-4"><p className="text-xs text-slate-500">ACCOUNT ACCESS</p><p className="mt-1 text-sm font-medium text-slate-200">Secure sign in experience</p></div><div className="rounded-xl border border-white/5 bg-white/[.035] p-4"><p className="text-xs text-slate-500">PERSONAL DASHBOARD</p><p className="mt-1 text-sm font-medium text-slate-200">Your details in one place</p></div></div>
            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-xs text-slate-500">Ready when you are</span><span className="flex items-center gap-2 text-xs text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> Online</span></div>
          </div>
        </div>
      </section>
      <section className="container-page pb-20"><div className="mb-9 text-center"><p className="eyebrow">Built around you</p><h2 className="mt-3 text-3xl font-bold text-white">Everything you need to get started</h2><p className="mt-3 text-slate-400">A straightforward experience, from your first visit to your dashboard.</p></div><div className="grid gap-5 md:grid-cols-3">{features.map(({icon: Icon,title,text}) => <article key={title} className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"><span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-blue-500/15 text-blue-300"><Icon size={23}/></span><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></article>)}</div></section>
    </>
  )
}
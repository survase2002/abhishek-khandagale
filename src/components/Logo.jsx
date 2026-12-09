import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Abhishek Khandagale home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-950/40">
        <ShieldCheck size={23} />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-bold tracking-wide text-white sm:text-base">Abhishek Khandagale</span>
        <span className="block text-[10px] tracking-[.19em] text-slate-400 uppercase">Account Portal</span>
      </span>
    </Link>
  )
}
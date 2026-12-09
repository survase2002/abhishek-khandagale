import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) => `text-sm transition hover:text-white ${isActive ? 'text-white' : 'text-slate-400'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const close = () => setOpen(false)
  const signOut = () => { logout(); close(); navigate('/') }
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090f1f]/85 backdrop-blur-xl">
      <nav className="container-page flex h-[76px] items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <button onClick={signOut} className="btn-secondary !py-2 text-sm"><LogOut size={15}/> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-slate-300 transition hover:text-white">Login</Link>
              <Link to="/register" className="btn-primary !py-2.5 text-sm">Create account</Link>
            </>
          )}
        </div>
        <button className="rounded-lg p-2 text-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="border-t border-white/10 bg-[#0c1528] px-5 py-5 md:hidden">
        <div className="container-page flex flex-col gap-5">
          <Link onClick={close} to="/" className="text-slate-200">Home</Link>
          <Link onClick={close} to="/contact" className="text-slate-200">Contact</Link>
          {user ? <><Link onClick={close} to="/dashboard" className="text-slate-200">Dashboard</Link><button onClick={signOut} className="text-left text-slate-300">Logout</button></> :
            <><Link onClick={close} to="/login" className="text-slate-200">Login</Link><Link onClick={close} to="/register" className="btn-primary w-full">Register</Link></>}
        </div>
      </div>}
    </header>
  )
}
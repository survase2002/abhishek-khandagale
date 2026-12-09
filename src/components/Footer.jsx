import { Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#080d19]/70">
      <div className="container-page grid gap-10 py-10 sm:grid-cols-2 md:grid-cols-3">
        <div><Logo /><p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">A simple, secure and welcoming place to manage your account.</p></div>
        <div><h3 className="mb-4 text-sm font-semibold text-white">Quick links</h3><div className="flex flex-col gap-3 text-sm text-slate-400"><Link className="hover:text-white" to="/">Home</Link><Link className="hover:text-white" to="/contact">Contact</Link><Link className="hover:text-white" to="/login">Login</Link><Link className="hover:text-white" to="/register">Register</Link></div></div>
        <div><h3 className="mb-4 text-sm font-semibold text-white">Connect</h3><p className="mb-4 text-sm text-slate-400">Have a question? Get in touch.</p><div className="flex gap-3"><a aria-label="Email" className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-white" href="mailto:hello@example.com"><Mail size={18}/></a><a aria-label="LinkedIn" className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-white" href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={18}/></a><a aria-label="GitHub" className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:text-white" href="https://github.com" target="_blank" rel="noreferrer"><Github size={18}/></a></div></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} Abhishek Khandagale. All rights reserved. <span className="mx-2">•</span> Designed with care.</div>
    </footer>
  )
}
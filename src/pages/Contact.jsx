import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault(); setError(''); setSent(false)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.message.trim().length < 10) return setError('Please write a message with at least 10 characters.')
    // Frontend demo only. Connect this form to your backend or email service to deliver messages.
    setSent(true); setForm({ name: '', email: '', phone: '', message: '' })
  }
  return <section className="container-page py-16 sm:py-20"><div className="mb-12 max-w-2xl"><p className="eyebrow">Get in touch</p><h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">Let's start a conversation.</h1><p className="mt-4 leading-7 text-slate-400">Have a question or need help? Send a message using the form and we'll be happy to hear from you.</p></div>
    <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
      <div className="space-y-4"><div className="glass rounded-2xl p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-500/15 text-blue-300"><Mail/></span><h3 className="mt-4 font-semibold text-white">Email</h3><p className="mt-1 text-sm text-slate-400">hello@example.com</p></div><div className="glass rounded-2xl p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Phone/></span><h3 className="mt-4 font-semibold text-white">Phone</h3><p className="mt-1 text-sm text-slate-400">Add your contact number here</p></div><div className="glass rounded-2xl p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300"><MapPin/></span><h3 className="mt-4 font-semibold text-white">Location</h3><p className="mt-1 text-sm text-slate-400">India</p></div></div>
      <form onSubmit={submit} className="glass rounded-2xl p-6 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm text-slate-300">Your name<input className="field mt-2" name="name" value={form.name} onChange={update} placeholder="Full name" required/></label><label className="text-sm text-slate-300">Email address<input className="field mt-2" type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label className="mt-5 block text-sm text-slate-300">Phone number <span className="text-slate-500">(optional)</span><input className="field mt-2" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91"/></label><label className="mt-5 block text-sm text-slate-300">Message<textarea className="field mt-2 min-h-36 resize-y" name="message" value={form.message} onChange={update} placeholder="How can we help you?" required/></label>
        {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}{sent && <p role="status" className="mt-4 rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-300">Thank you! Your message passed the demo form validation. Connect a backend to receive it.</p>}
        <button className="btn-primary mt-6 w-full sm:w-auto">Send message <Send size={16}/></button>
      </form>
    </div>
  </section>
}
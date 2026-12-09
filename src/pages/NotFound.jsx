import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="container-page flex min-h-[520px] flex-col items-center justify-center text-center"><p className="eyebrow">404 error</p><h1 className="mt-3 text-6xl font-bold text-white">Page not found</h1><p className="mt-4 text-slate-400">The page you're looking for doesn't exist.</p><Link className="btn-primary mt-8" to="/">Back to home</Link></section>
}
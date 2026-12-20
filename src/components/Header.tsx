import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-xl">
      <motion.div style={{ scaleX: bar }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-brand via-violet to-cyan" />
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold">{site.name}</a>
        <ul className="hidden md:flex gap-1">
          {nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className={`relative block px-4 py-2 text-sm transition-colors ${active === n.id ? 'text-fg' : 'text-mute hover:text-fg'}`}>
              {active === n.id && <motion.span layoutId="navdot" className="absolute inset-x-4 -bottom-0.5 h-px bg-cyan" />}{n.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn-primary hidden md:inline-flex rounded-full px-5 py-2 text-sm font-medium">Let's Talk</a>
        <button className="md:hidden grid h-11 w-11 place-items-center" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden border-t border-line bg-ink">
            <ul className="px-5 py-3">{nav.map((n) => <li key={n.id}><a onClick={() => setOpen(false)} href={`#${n.id}`} className="block py-3 text-lg">{n.label}</a></li>)}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

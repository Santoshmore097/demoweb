import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode, MouseEvent } from 'react'
import { Landmark, HeartPulse, Building2, Code2, Layers, Globe, Brain, RefreshCw, Plug, Cloud, Workflow, PenTool, Compass, BookOpen, Sparkles, ShieldCheck, Expand, Handshake, MessagesSquare, KeyRound, Circle, type LucideIcon } from 'lucide-react'
const map: Record<string, LucideIcon> = { Landmark, HeartPulse, Building2, Code2, Layers, Globe, Brain, RefreshCw, Plug, Cloud, Workflow, PenTool, Compass, BookOpen, Sparkles, ShieldCheck, Expand, Handshake, MessagesSquare, KeyRound }

export const ease = [0.22, 1, 0.36, 1] as const

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Circle
  return <C className={className} aria-hidden />
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease, delay }}>
      {children}
    </motion.div>
  )
}

// Cursor-following glow for cards
export function glow(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export function Heading({ title, children, id }: { title: string; children?: ReactNode; id?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <h2 id={id} className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1]">{title}</h2>
      {children && <p className="mt-5 text-lg text-mute leading-relaxed">{children}</p>}
    </Reveal>
  )
}

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`relative px-5 sm:px-8 py-24 lg:py-32 ${className}`}><div className="mx-auto max-w-7xl">{children}</div></section>
}

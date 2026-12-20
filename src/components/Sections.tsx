import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform, animate } from 'motion/react'
import { Check, ArrowUpRight } from 'lucide-react'
import { stats, highlights, industries, ai, services, steps, why, site } from '../content'
import { Heading, Icon, Reveal, Section, glow } from './ui'
import Network from './Network'

const AI_COLORS = ['#8b5cf6', '#22d3ee', '#4c7dff']

function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null), inView = useInView(ref, { once: true })
  const [txt, setTxt] = useState(value)
  useEffect(() => {
    const n = Number(value)
    if (!inView || !Number.isFinite(n)) return
    setTxt('0'); const c = animate(0, n, { duration: 1.4, onUpdate: (v) => setTxt(String(Math.round(v))) }); return () => c.stop()
  }, [inView, value])
  return <div ref={ref}><div className="grad-text font-display text-5xl font-semibold">{txt}</div><p className="mt-2 text-sm text-mute">{label}</p></div>
}

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <Heading title="Your Technology Partner for Complex Digital Challenges.">
            We are a team of passionate engineers, domain specialists, and AI practitioners who help organizations turn business challenges into scalable digital solutions.
          </Heading>
          <Reveal delay={.1} className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">{stats.map((s) => <Stat key={s.label} {...s} />)}</Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {highlights.map(([t, d], i) => (
            <Reveal key={t} delay={i * .06}><li className="card h-full p-6" onMouseMove={glow}><h3 className="font-medium">{t}</h3><p className="mt-2 text-sm leading-relaxed text-mute">{d}</p></li></Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Visual({ kind }: { kind: string }) {
  const loop = { duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 320 110" className="h-28 w-full" aria-hidden>
      {kind === 'bank' && <>
        {[30, 55, 40, 75, 60, 90].map((h, i) => <motion.rect key={i} x={20 + i * 28} width="16" rx="3" fill="#4c7dff" fillOpacity=".5" initial={{ y: 100, height: 0 }} whileInView={{ y: 100 - h, height: h }} viewport={{ once: true }} transition={{ delay: i * .08, duration: .8 }} />)}
        <motion.path d="M20 80 L70 55 L120 65 L170 30 L220 40 L270 15" stroke="#22d3ee" strokeWidth="2" fill="none" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1 } as never} transition={{ ...loop, repeatType: "loop" as const }} />
        {[[200, 30], [250, 60], [290, 25]].map(([x, y], i) => <motion.circle key={i} cx={x + 20} cy={y} r="4" fill="#8b5cf6" animate={{ opacity: [.2, 1, .2] }} transition={{ ...loop, delay: i * .5 }} />)}
      </>}
      {kind === 'health' && <>
        <path d="M0 55 H300" stroke="#1e2b4d" />
        <motion.path d="M0 55 H90 L105 20 L125 95 L142 40 L155 55 H320" stroke="#22d3ee" strokeWidth="2.5" fill="none" strokeLinecap="round" initial={{ pathLength: 0 } as never} animate={{ pathLength: 1, opacity: [1, 1, 0] } as never} transition={{ duration: 3, repeat: Infinity }} />
        {[[40, 25], [250, 85], [280, 25]].map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r="4" fill="#4c7dff" animate={{ scale: [1, 1.6, 1] }} transition={{ ...loop, delay: i * .6 }} />)}
      </>}
      {kind === 'gov' && <>
        {[[60, 30], [160, 20], [260, 35], [110, 80], [210, 85]].map(([x, y], i, a) => <g key={i}>
          {a.slice(i + 1).map(([x2, y2], j) => <line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke="#4c7dff" strokeOpacity=".3" />)}
          <motion.rect x={x - 8} y={y - 8} width="16" height="16" rx="3" fill="#8b5cf6" animate={{ opacity: [.4, 1, .4] }} transition={{ ...loop, delay: i * .4 }} /></g>)}
      </>}
    </svg>
  )
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  return (
    <motion.article className="card flex h-full flex-col p-7" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onMouseMove={(e) => {
      glow(e); const r = e.currentTarget.getBoundingClientRect()
      ry.set(((e.clientX - r.left) / r.width - .5) * 5); rx.set(-((e.clientY - r.top) / r.height - .5) * 5)
    }} onMouseLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.article>
  )
}

export function Industries() {
  return (
    <Section id="industries" className="bg-navy/40">
      <Heading title="Built for the industries where software cannot fail.">Three regulated sectors, one engineering approach: understand the workflow first, then build for security, scale and clarity.</Heading>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {industries.map((ind, i) => (
          <Reveal key={ind.title} delay={i * .1}>
            <TiltCard>
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-cyan"><Icon name={ind.icon} className="h-5 w-5" /></span><h3 className="text-xl font-semibold leading-tight">{ind.title}</h3></div>
              <Visual kind={ind.kind} />
              <p className="text-sm leading-relaxed text-mute">{ind.desc}</p>
              <ul className="mt-5 grid flex-1 gap-2.5 text-sm">{ind.items.map((c) => <li key={c} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden />{c}</li>)}</ul>
              <a href="#contact" className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-cyan">Discuss Your Requirements <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function AI() {
  const labels = ['LLMs', 'RAG', 'Agents', 'Embeddings']
  return (
    <Section id="ai">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Heading title="Bringing Intelligence Into Every Layer of Software.">
            We combine traditional software engineering with modern AI to build applications that support your teams. AI enhances workflows and decision-making; it does not replace the domain expertise and judgment of your people.
          </Heading>
        </div>
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-navy/50">
          <Network colors={AI_COLORS} count={40} />
          {labels.map((l, i) => <motion.span key={l} aria-hidden className="absolute rounded-full border border-violet/40 bg-ink/80 px-3 py-1 text-xs text-fg" style={{ left: `${12 + i * 22}%`, top: `${18 + (i % 2) * 52}%` }}
            animate={{ y: [0, -7, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}>{l}</motion.span>)}
        </Reveal>
      </div>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ai.map((a, i) => <Reveal key={a} delay={(i % 5) * .05}><li className="card flex h-full min-h-24 items-end p-5 text-[15px] font-medium" onMouseMove={glow}>{a}</li></Reveal>)}
      </ul>
    </Section>
  )
}

export function Services() {
  return (
    <Section id="services" className="bg-navy/40">
      <Heading title="Everything from first prototype to production platform." />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([ic, t, d], i) => (
          <Reveal key={t} delay={(i % 3) * .07}><li className="card group h-full p-7" onMouseMove={glow}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet/15 text-violet transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110"><Icon name={ic} className="h-5 w-5" /></span>
            <h3 className="mt-5 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-mute">{d}</p></li></Reveal>
        ))}
      </ul>
    </Section>
  )
}

export function Approach() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <Section id="approach" className="bg-navy/40">
      <Heading title="From Business Challenges to Production-Ready Solutions." />
      <ol ref={ref} className="relative mt-16 max-w-3xl">
        <div className="absolute bottom-2 left-[19px] top-2 w-px bg-line" aria-hidden><motion.div style={{ height: h }} className="w-px bg-gradient-to-b from-brand to-cyan" /></div>
        {steps.map(([t, d], i) => (
          <Reveal key={t}><li className="relative flex gap-6 pb-12 last:pb-0">
            <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand/60 bg-ink font-display text-sm text-cyan">{String(i + 1).padStart(2, '0')}</span>
            <div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 max-w-xl leading-relaxed text-mute">{d}</p></div></li></Reveal>
        ))}
      </ol>
    </Section>
  )
}

export function Why() {
  return (
    <Section id="why">
      <Heading title="Domain Understanding. Engineering Excellence. Intelligent Innovation." />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.map(([ic, t, d], i) => (
          <Reveal key={t} delay={(i % 4) * .06}><li className="card h-full p-6" onMouseMove={glow}><Icon name={ic} className="h-6 w-6 text-cyan" /><h3 className="mt-4 font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-mute">{d}</p></li></Reveal>
        ))}
      </ul>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-mute md:flex-row md:items-center">
        <div><p className="font-display text-base text-fg">{site.name}</p><p className="mt-1">Enterprise software and AI engineering for Banking, Healthcare and Government.</p></div>
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}

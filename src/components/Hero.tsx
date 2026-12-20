import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Landmark, HeartPulse, Building2, ArrowRight } from 'lucide-react'
import Network from './Network'
import { ease } from './ui'

const COLORS = ['#4c7dff', '#22d3ee', '#8b5cf6']
const words = 'Engineering Intelligent Digital Solutions for Mission-Critical Industries.'.split(' ')
const tags = [['Banking', Landmark, 'left-[4%] top-[14%]'], ['Healthcare', HeartPulse, 'right-[2%] top-[42%]'], ['Government', Building2, 'left-[14%] bottom-[10%]']] as const

export default function Hero() {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const tx = useTransform(mx, (v) => v * 18), ty = useTransform(my, (v) => v * 18)
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
      onPointerMove={(e) => { mx.set(e.clientX / innerWidth - .5); my.set(e.clientY / innerHeight - .5) }}>
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="orb -left-24 top-10 h-96 w-96 bg-brand" aria-hidden /><div className="orb right-0 top-1/3 h-80 w-80 bg-violet" style={{ animationDelay: '-8s' }} aria-hidden />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-[2.5rem] font-semibold leading-[1.05] sm:text-6xl xl:text-7xl" aria-label={words.join(' ')}>
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span className={`inline-block ${i > 0 && i < 3 ? 'grad-text' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.07 }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease, delay: 1 }} className="mt-7 max-w-xl text-lg leading-relaxed text-mute">
            We build secure, scalable, AI-powered software solutions for Banking, Healthcare, and Government, combining deep domain expertise with modern engineering.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease, delay: 1.15 }} className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary group inline-flex min-h-12 items-center gap-2 rounded-full px-7 font-medium transition-transform hover:scale-[1.03]">Let's Discuss Your Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
            <a href="#industries" className="inline-flex min-h-12 items-center rounded-full border border-line px-7 font-medium transition-colors hover:border-brand hover:bg-brand/10">Explore Our Expertise</a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: .8 }} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-mute">
            {tags.map(([t, I]) => <li key={t} className="flex items-center gap-2"><I className="h-4 w-4 text-cyan" aria-hidden />{t}</li>)}
          </motion.ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease, delay: .4 }} style={{ x: tx, y: ty }}
          className="relative aspect-square w-full max-w-xl justify-self-center rounded-[2rem] border border-line/70 bg-navy/40 backdrop-blur-sm" aria-hidden>
          <Network colors={COLORS} count={46} />
          {tags.map(([t, I, pos], i) => (
            <motion.div key={t} className={`absolute ${pos} flex items-center gap-2 rounded-full border border-line bg-ink/80 px-4 py-2 text-sm backdrop-blur-md`}
              animate={{ y: [0, -8, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}><I className="h-4 w-4 text-cyan" />{t}</motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

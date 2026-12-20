import { useEffect, useRef } from 'react'

type N = { x: number; y: number; vx: number; vy: number; c: string }

// Lightweight canvas network: nodes, links and travelling data pulses. Pauses off-screen.
export default function Network({ colors, count = 44, className = '' }: { colors: string[]; count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, visible = true
    const n = Math.min(count, innerWidth < 640 ? 26 : count)
    const nodes: N[] = Array.from({ length: n }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .00018, vy: (Math.random() - .5) * .00018, c: colors[i % colors.length] }))
    const pulses = Array.from({ length: 6 }, () => ({ a: 0, b: 0, t: Math.random() }))
    const size = () => {
      const d = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of nodes) { if (!reduce) { p.x += p.vx * 16; p.y += p.vy * 16 } if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1 }
      const L = Math.min(w, h) * .3
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const dx = (nodes[i].x - nodes[j].x) * w, dy = (nodes[i].y - nodes[j].y) * h, d = Math.hypot(dx, dy)
        if (d < L) { ctx.strokeStyle = `rgba(120,150,255,${(1 - d / L) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(nodes[i].x * w, nodes[i].y * h); ctx.lineTo(nodes[j].x * w, nodes[j].y * h); ctx.stroke() }
      }
      for (const p of nodes) { ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, 2.6, 0, 7); ctx.fill() }
      ctx.shadowBlur = 0
      if (!reduce) for (const q of pulses) {
        q.t += .012
        if (q.t >= 1) { q.t = 0; q.a = (Math.random() * n) | 0; q.b = (Math.random() * n) | 0 }
        const A = nodes[q.a], B = nodes[q.b]
        if (A && B && Math.hypot((A.x - B.x) * w, (A.y - B.y) * h) < L * 1.6) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc((A.x + (B.x - A.x) * q.t) * w, (A.y + (B.y - A.y) * q.t) * h, 2, 0, 7); ctx.fill() }
      }
    }
    const loop = () => { if (visible) draw(); raf = requestAnimationFrame(loop) }
    size(); draw()
    const ro = new ResizeObserver(() => { size(); draw() }); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(cv)
    if (!reduce) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [colors, count])
  return <canvas ref={ref} className={`w-full h-full ${className}`} aria-hidden />
}

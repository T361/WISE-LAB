import { useEffect, useRef } from 'react'

/**
 * Full-viewport "plexus" background: a constellation of glowing nodes and
 * connecting lines, dense and magenta-red in the top-left corner, dense and
 * electric-blue in the bottom-right, fading into deep navy in the middle.
 * Drawn on a canvas (no image asset); drifts gently and pauses when the tab is
 * hidden. Renders a single static frame under prefers-reduced-motion.
 */

interface Node {
  /** Base position in 0..1 viewport space */
  bx: number
  by: number
  ax: number
  ay: number
  speed: number
  phase: number
  r: number
  /** 0 = red corner, 1 = blue corner (colour mix) */
  mix: number
  /** 0..1 brightness, strongest near the corners */
  power: number
  big: boolean
}

const RED: [number, number, number] = [255, 38, 96]
// Right side: brand purple #6C1D7A (108,29,122), lightened slightly for nodes/lines so they read on dark navy
const BLUE: [number, number, number] = [166, 62, 186]

function lerpColor(t: number): [number, number, number] {
  return [
    RED[0] + (BLUE[0] - RED[0]) * t,
    RED[1] + (BLUE[1] - RED[1]) * t,
    RED[2] + (BLUE[2] - RED[2]) * t,
  ]
}

function buildNodes(perCorner: number, scattered: number): Node[] {
  const nodes: Node[] = []
  const make = (bx: number, by: number, mix: number, power: number) => {
    nodes.push({
      bx,
      by,
      ax: 0.004 + Math.random() * 0.012,
      ay: 0.004 + Math.random() * 0.012,
      speed: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      r: 0.8 + Math.random() * 1.6,
      mix,
      power,
      big: Math.random() < 0.09,
    })
  }

  for (let i = 0; i < perCorner; i++) {
    // top-left (red) — radius biased toward the corner
    const a = Math.random() * (Math.PI / 2)
    const d = Math.pow(Math.random(), 1.35) * 0.62
    make(Math.cos(a) * d * 0.9, Math.sin(a) * d * 1.05, Math.random() * 0.12, 1 - d * 0.9)

    // bottom-right (blue)
    const b = Math.random() * (Math.PI / 2)
    const e = Math.pow(Math.random(), 1.35) * 0.62
    make(
      1 - Math.cos(b) * e * 0.9,
      1 - Math.sin(b) * e * 1.05,
      0.88 + Math.random() * 0.12,
      1 - e * 0.9,
    )
  }

  // a few faint strays across the middle so the field feels continuous
  for (let i = 0; i < scattered; i++) {
    const x = Math.random()
    make(x, Math.random(), Math.min(1, Math.max(0, x + (Math.random() - 0.5) * 0.3)), 0.22)
  }
  return nodes
}

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 768
    const nodes = buildNodes(small ? 34 : 68, small ? 8 : 18)

    // Pre-pick triangles (node + two nearest neighbours) for the faceted look
    const triangles: [number, number, number][] = []
    {
      const picks = nodes
        .map((n, i) => ({ n, i }))
        .filter(({ n }) => n.power > 0.55)
        .sort(() => Math.random() - 0.5)
        .slice(0, small ? 8 : 18)
      for (const { n, i } of picks) {
        const near = nodes
          .map((m, j) => ({ j, d: (m.bx - n.bx) ** 2 + (m.by - n.by) ** 2 }))
          .filter(({ j }) => j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2)
        if (near.length === 2) triangles.push([i, near[0].j, near[1].j])
      }
    }

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let running = true
    const px = new Float32Array(nodes.length)
    const py = new Float32Array(nodes.length)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const t = time / 1000
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        px[i] = (n.bx + Math.sin(t * n.speed + n.phase) * n.ax) * w
        py[i] = (n.by + Math.cos(t * n.speed * 0.9 + n.phase) * n.ay) * h
      }

      // faceted triangles
      for (const [a, b, c] of triangles) {
        const na = nodes[a]
        const [r, g, bl] = lerpColor(na.mix)
        ctx.beginPath()
        ctx.moveTo(px[a], py[a])
        ctx.lineTo(px[b], py[b])
        ctx.lineTo(px[c], py[c])
        ctx.closePath()
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${bl | 0},${0.05 * na.power})`
        ctx.fill()
      }

      // connecting lines
      const link = Math.max(120, Math.min(w, h) * 0.2)
      const link2 = link * link
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = px[i] - px[j]
          const dy = py[i] - py[j]
          const d2 = dx * dx + dy * dy
          if (d2 > link2) continue
          const closeness = 1 - Math.sqrt(d2) / link
          const alpha = closeness * Math.min(nodes[i].power, nodes[j].power) * 0.75
          if (alpha < 0.02) continue
          const [r, g, b] = lerpColor((nodes[i].mix + nodes[j].mix) / 2)
          ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${alpha})`
          ctx.beginPath()
          ctx.moveTo(px[i], py[i])
          ctx.lineTo(px[j], py[j])
          ctx.stroke()
        }
      }

      // nodes (soft glow for the larger ones)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const [r, g, b] = lerpColor(n.mix)
        const col = `${r | 0},${g | 0},${b | 0}`
        if (n.big) {
          const rad = 9 + n.r * 4
          const grad = ctx.createRadialGradient(px[i], py[i], 0, px[i], py[i], rad)
          grad.addColorStop(0, `rgba(${col},${0.55 * n.power})`)
          grad.addColorStop(1, `rgba(${col},0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(px[i], py[i], rad, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(255,${(g + 120) | 0},${(b + 80) > 255 ? 255 : (b + 80) | 0},${0.35 + 0.6 * n.power})`
        ctx.beginPath()
        ctx.arc(px[i], py[i], n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time: number) => {
      if (!running) return
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (reduced) return
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const onResize = () => {
      resize()
      if (reduced) draw(0)
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{
        background: [
          'radial-gradient(75% 70% at 0% 0%, rgba(214,24,84,0.50) 0%, rgba(120,16,90,0.26) 38%, transparent 70%)',
          'radial-gradient(75% 70% at 100% 100%, rgba(108,29,122,0.75) 0%, rgba(108,29,122,0.36) 40%, transparent 72%)',
          'radial-gradient(55% 60% at 100% 35%, rgba(108,29,122,0.38) 0%, transparent 70%)',
          'radial-gradient(60% 50% at 50% 45%, rgba(40,24,110,0.20) 0%, transparent 70%)',
          'linear-gradient(135deg, #0a0414 0%, #05030f 50%, #07040f 100%)',
        ].join(','),
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}

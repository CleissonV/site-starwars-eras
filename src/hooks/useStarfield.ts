import { useEffect } from 'react'
import type { RefObject } from 'react'

interface Star {
  x: number
  y: number
  z: number
  size: number
  twinkle: number
}

/**
 * Layered starfield with subtle drift + twinkle. The deeper a star (higher z),
 * the slower it drifts — cheap parallax that reads as depth behind the content.
 */
export function useStarfield(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let stars: Star[] = []

    const build = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(260, Math.floor((canvas.width * canvas.height) / 7000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 0.8 + 0.2,
        size: Math.random() * 1.6 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
      }))
    }
    build()
    window.addEventListener('resize', build)

    let frame: number
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of stars) {
        s.y += s.z * 0.12
        s.twinkle += 0.02
        if (s.y > canvas.height + 2) {
          s.y = -2
          s.x = Math.random() * canvas.width
        }
        const alpha = 0.35 + Math.sin(s.twinkle) * 0.35 + s.z * 0.2
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha))
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * s.z, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', build)
    }
  }, [canvasRef])
}

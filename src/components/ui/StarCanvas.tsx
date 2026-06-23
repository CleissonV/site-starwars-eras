import { useRef } from 'react'
import { useStarfield } from '../../hooks/useStarfield'

export default function StarCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useStarfield(ref)
  return (
    <canvas
      ref={ref}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  )
}

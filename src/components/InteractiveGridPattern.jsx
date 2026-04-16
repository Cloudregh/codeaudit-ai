import React, { useEffect, useRef, useState } from 'react'

export default function InteractiveGridPattern({
  gridSize = 40,
  maskSize = 420,
  stroke = 'var(--green)',
  smallOpacity = 0.06,
  largeOpacity = 0.10,
  className = '',
}) {
  const svgRef = useRef(null)
  const rafRef = useRef(null)
  const visibleRef = useRef(true)
  const [pos, setPos] = useState({ x: 0, y: 0, visible: true })

  useEffect(() => {
    const el = svgRef.current
    if (!el) return

    // initialize center
    const rect = el.getBoundingClientRect()
    setPos({ x: rect.width / 2, y: rect.height / 2, visible: true })

    let running = true

    const onMove = (e) => {
      if (!el || !running) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height

      if (!inside) {
        if (visibleRef.current) {
          visibleRef.current = false
          setPos((p) => ({ ...p, visible: false }))
        }
        return
      }

      if (!visibleRef.current) visibleRef.current = true

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        setPos({ x, y, visible: true })
        rafRef.current = null
      })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('touchmove', onMove, { passive: true })

    const onResize = () => {
      if (!el) return
      const rr = el.getBoundingClientRect()
      setPos((p) => ({ ...p, x: rr.width / 2, y: rr.height / 2 }))
    }
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('resize', onResize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const useCenter = !pos || !pos.x
  const maskImage = useCenter
    ? `radial-gradient(${maskSize}px circle at center, rgba(255,255,255,1), rgba(255,255,255,0))`
    : `radial-gradient(circle ${maskSize}px at ${Math.round(pos.x)}px ${Math.round(pos.y)}px, rgba(255,255,255,1) 0%, rgba(255,255,255,1) ${Math.round(
        maskSize * 0.45
      )}px, rgba(255,255,255,0) ${Math.round(maskSize * 0.9)}px)`

  const style = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
    color: stroke,
    maskImage,
    WebkitMaskImage: maskImage,
    transition: 'mask-image 240ms, -webkit-mask-image 240ms',
  }

  const snapX = Math.round(pos.x / gridSize) * gridSize
  const snapY = Math.round(pos.y / gridSize) * gridSize

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      style={style}
      className={className}
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid-small" width={gridSize} height={gridSize} patternUnits="userSpaceOnUse">
          <path d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`} fill="none" stroke="currentColor" strokeOpacity={smallOpacity} strokeWidth="1" />
        </pattern>

        <pattern id="grid-large" width={gridSize * 4} height={gridSize * 4} patternUnits="userSpaceOnUse">
          <path d={`M ${gridSize * 4} 0 L 0 0 0 ${gridSize * 4}`} fill="none" stroke="currentColor" strokeOpacity={largeOpacity} strokeWidth="1" />
        </pattern>

        <filter id="grid-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="100%" height="100%" fill="url(#grid-small)" />
      <rect width="100%" height="100%" fill="url(#grid-large)" />

      <g pointerEvents="none">
        <circle
          cx={snapX}
          cy={snapY}
          r={gridSize * 0.9}
          fill="currentColor"
          opacity={pos.visible ? 0.06 : 0}
          filter="url(#grid-blur)"
          style={{ transition: 'opacity 180ms, transform 160ms' }}
        />
      </g>
    </svg>
  )
}

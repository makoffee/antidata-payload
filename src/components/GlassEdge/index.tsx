'use client'

import React, { useCallback, useEffect, useRef } from 'react'

import { cn } from '@/utilities/ui'

const EASE = 0.14 // fraction of the remaining distance covered per frame

// Pointer-follow spotlight for `.glass-edge` boxes. Sets --mx/--my on the element, easing toward the
// pointer (lerp) in a rAF loop that sleeps once it catches up; no React state, no re-renders.
// The first move after entering snaps to the pointer so the glow doesn't sweep in from elsewhere.
// Touch has no hover, so it keeps the static gradient. Reduced motion follows without easing.
export function useGlassFollow<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const following = useRef(false)
  const raf = useRef(0)

  const paint = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--mx', `${current.current.x}px`)
    el.style.setProperty('--my', `${current.current.y}px`)
  }, [])

  const tick = useCallback(() => {
    const c = current.current
    const t = target.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    c.x += (t.x - c.x) * (reduce ? 1 : EASE)
    c.y += (t.y - c.y) * (reduce ? 1 : EASE)
    paint()
    raf.current =
      Math.abs(t.x - c.x) > 0.3 || Math.abs(t.y - c.y) > 0.3 ? requestAnimationFrame(tick) : 0
  }, [paint])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current
      if (!el || e.pointerType === 'touch') return
      const rect = el.getBoundingClientRect()
      target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      if (!following.current) {
        following.current = true
        current.current = { ...target.current }
        paint()
        el.style.setProperty('--glass-edge-follow', '1')
      }
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    },
    [paint, tick],
  )

  const onPointerLeave = useCallback(() => {
    following.current = false
    ref.current?.style.setProperty('--glass-edge-follow', '0')
  }, [])

  return { onPointerLeave, onPointerMove, ref }
}

// A `.glass-edge` box with the follow effect, for plain (non-motion) containers
export const GlassEdge: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => {
  const follow = useGlassFollow<HTMLDivElement>()
  return (
    <div className={cn('glass-edge', className)} {...follow}>
      {children}
    </div>
  )
}

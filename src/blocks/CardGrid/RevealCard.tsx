'use client'

import { motion, MotionConfig } from 'motion/react'
import React from 'react'

import { useGlassFollow } from '@/components/GlassEdge'
import { cn } from '@/utilities/ui'

// A shadcn Card that fades in on scroll (no movement: sliding glass re-blurs every frame and flickers),
// animating itself rather than a wrapper.
// backdrop-filter (the frosted glass) has nothing to blur while an ancestor is fading, so
// animating a parent made the glass pop in at the end; the card's own opacity keeps it intact.
export const RevealCard: React.FC<{
  children: React.ReactNode
  className?: string
  delay?: number
  // Frosted-glass edge: gradient hairline with a pointer-follow glow instead of a flat border
  glass?: boolean
}> = ({ children, className, delay = 0, glass = false }) => {
  const follow = useGlassFollow<HTMLDivElement>()

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn(
          'bg-card text-card-foreground rounded-lg border shadow-sm',
          glass && 'glass-edge border-0',
          className,
        )}
        data-slot="card"
        initial={{ opacity: 0 }}
        transition={{ delay, duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
        whileInView={{ opacity: 1 }}
        {...(glass ? follow : {})}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}

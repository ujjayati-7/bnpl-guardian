'use client'
import { useEffect, useRef } from 'react'
import { useInView, motion } from 'framer-motion'

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 2,
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = value
    const increment = end / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        start = end
        clearInterval(timer)
      }
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.floor(start).toLocaleString()}${suffix}`
      }
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [isInView, value, prefix, suffix, duration])

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  )
}

'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  color: string
}

const bubbleColors = [
  'rgba(173, 216, 230, 0.7)', // light blue
  'rgba(255, 255, 224, 0.7)', // light yellow
  'rgba(144, 238, 144, 0.7)', // light green
  'rgba(255, 255, 255, 0.8)', // white
]

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const pendingPositionRef = useRef<{ x: number; y: number } | null>(null)
  const frameRef = useRef<number | null>(null)
  const timeoutIdsRef = useRef<number[]>([])

  const flushMousePosition = useCallback(() => {
    frameRef.current = null
    if (!pendingPositionRef.current) return
    setPosition(pendingPositionRef.current)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      pendingPositionRef.current = { x: e.clientX, y: e.clientY }
      setIsVisible((prev) => (prev ? prev : true))

      if (frameRef.current !== null) return
      frameRef.current = window.requestAnimationFrame(flushMousePosition)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
      }
    }
  }, [flushMousePosition])

  const handleClick = useCallback((e: MouseEvent) => {
    if (!isVisible) return

    const newBubbles: Bubble[] = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: e.clientX + (Math.random() - 0.5) * 60,
      y: e.clientY + (Math.random() - 0.5) * 60,
      size: Math.random() * 12 + 8,
      color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
    }))

    const bubbleIds = new Set(newBubbles.map((bubble) => bubble.id))
    
    setBubbles((prev) => [...prev, ...newBubbles].slice(-24))
    
    const timeoutId = window.setTimeout(() => {
      setBubbles((prev) => prev.filter((bubble) => !bubbleIds.has(bubble.id)))
      timeoutIdsRef.current = timeoutIdsRef.current.filter((id) => id !== timeoutId)
    }, 800)
    timeoutIdsRef.current.push(timeoutId)
  }, [isVisible])

  useEffect(() => {
    window.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('click', handleClick)
      timeoutIdsRef.current.forEach((id) => window.clearTimeout(id))
      timeoutIdsRef.current = []
    }
  }, [handleClick])

  if (!isVisible) return null

  return (
    <>
      {/* Custom image cursor */}
      <div
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{ left: position.x, top: position.y }}
      >
        <img
          src="/images/cursor.webp"
          alt="cursor"
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className="drop-shadow-lg object-contain opacity-75"
        />
      </div>

      {/* Bubbles on click */}
      {bubbles.map(bubble => (
        <div
          key={bubble.id}
          className="pointer-events-none fixed z-[9998] bubble-animation"
          style={{ left: bubble.x, top: bubble.y }}
        >
          <div
            className="rounded-full"
            style={{
              width: bubble.size,
              height: bubble.size,
              backgroundColor: bubble.color,
              boxShadow: `0 0 6px ${bubble.color}, inset 0 0 3px rgba(255,255,255,0.5)`,
            }}
          />
        </div>
      ))}
    </>
  )
}

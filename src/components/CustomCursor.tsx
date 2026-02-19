import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Use motion values for better performance than state
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth spring animation for the trailer
  const springConfig = { damping: 25, stiffness: 120 }
  const trailerX = useSpring(mouseX, springConfig)
  const trailerY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    setIsVisible(true)

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleMouseEnter = () => setIsHovered(true)
    const handleMouseLeave = () => setIsHovered(false)

    window.addEventListener('mousemove', moveCursor)

    // Add event listeners to interactive elements
    const updateListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, [role="button"]')
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mouseleave', handleMouseLeave)
      })
    }
    
    updateListeners()

    // Mutation observer to handle dynamically added elements
    const observer = new MutationObserver((mutations) => {
      let shouldUpdate = false
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          shouldUpdate = true
        }
      })
      if (shouldUpdate) updateListeners()
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, [role="button"]')
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
      observer.disconnect()
    }
  }, [mouseX, mouseY])

  if (!isVisible) return null

  return (
    <>
      <style>{`
        body, a, button, input, textarea {
          cursor: none !important;
        }
      `}</style>
      
      {/* Main Cursor (Small Diamond) */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-amber pointer-events-none z-[99999] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          rotate: 45
        }}
        animate={{
            scale: isHovered ? 0 : 1, // Hide inner diamond on hover
            opacity: isHovered ? 0 : 1
        }}
      />

      {/* Trailer (Outline Diamond) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998] border border-amber/80"
        style={{
          x: trailerX,
          y: trailerY,
          translateX: '-50%',
          translateY: '-50%',
          rotate: 45
        }}
        animate={{
          width: isHovered ? 40 : 16,
          height: isHovered ? 40 : 16,
          borderColor: isHovered ? 'rgba(200, 151, 60, 1)' : 'rgba(200, 151, 60, 0.6)',
          rotate: isHovered ? 135 : 45, // Rotate 90deg on hover
          backgroundColor: isHovered ? 'rgba(200, 151, 60, 0.1)' : 'transparent'
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </>
  )
}

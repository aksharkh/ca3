import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Coffee, Wine } from 'lucide-react'
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5) // 0 to 1
  const smoothMouseX = useSpring(mouseX, { stiffness: 100, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const { left, width } = containerRef.current.getBoundingClientRect()
    const relativeX = (e.clientX - left) / width
    mouseX.set(relativeX)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
  }

  // Calculate width percentages for the split
  // We use a clip-path approach or just width. Let's use clip-path for performance.
  // Left side (Day) is always full width/height, but clipped.
  // Right side (Night) is below it, full width/height.
  // Actually, easiest is: Right side on top, clipped by inset from left.
  
  // Let's map 0..1 to 0%..100%
  // But we want it to feel magnetic.
  
  // Transform for the divider line position
  const dividerPosition = useTransform(smoothMouseX, value => `${value * 100}%`)

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-obsidian"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 
        --------------------------------------------------
        LAYER 1: DAY (LEFT SIDE) - Technically the base layer
        --------------------------------------------------
      */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 bg-cream/10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/20" /> {/* Slight dim for text */}
        
        {/* Day Content - Positioned absolutely but only visible when this side is visible */}
        <div className="absolute inset-0 flex items-center justify-start px-20">
          <div className="max-w-xl opacity-90">
             <div className="flex items-center gap-3 mb-4 text-amber">
                <Coffee size={24} />
                <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold">Morning Rituals</span>
             </div>
             <h2 className="font-display text-6xl md:text-7xl text-white mb-6 drop-shadow-lg">
               Artisan <br/> <span className="text-amber">Roasts</span>
             </h2>
             <p className="font-body text-white/90 text-lg max-w-sm drop-shadow-md">
               Start your day with single-origin beans, roasted daily in Brooklyn.
             </p>
          </div>
        </div>
      </div>

      {/* 
        --------------------------------------------------
        LAYER 2: NIGHT (RIGHT SIDE) - Clipped on top
        --------------------------------------------------
      */}
      <motion.div 
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ 
          clipPath: useTransform(smoothMouseX, value => `inset(0 0 0 ${value * 100}%)`) 
        }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=2670&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 bg-obsidian/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />

        {/* Night Content */}
        <div className="absolute inset-0 flex items-center justify-end px-20 text-right">
          <div className="max-w-xl opacity-90">
             <div className="flex items-center justify-end gap-3 mb-4 text-amber">
                <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold">Evening Elegance</span>
                <Wine size={24} />
             </div>
             <h2 className="font-display text-6xl md:text-7xl text-white mb-6 drop-shadow-lg">
               Curated <br/> <span className="text-amber">Cocktails</span>
             </h2>
             <p className="font-body text-white/90 text-lg max-w-sm ml-auto drop-shadow-md">
               Unwind with our award-winning wine list and signature mixology.
             </p>
          </div>
        </div>
      </motion.div>

      {/* 
        --------------------------------------------------
        LAYER 3: DIVIDER & CENTER BRANDING
        --------------------------------------------------
      */}
      
      {/* The Line */}
      <motion.div 
        className="absolute top-0 bottom-0 w-[1px] bg-amber z-20 pointer-events-none shadow-[0_0_20px_rgba(200,151,60,0.8)]"
        style={{ left: dividerPosition }}
      />
      
      {/* Drag Handle Icon (Visual cue) */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-amber/50 flex items-center justify-center z-20 bg-black/20 backdrop-blur-sm"
        style={{ left: dividerPosition, x: '-50%' }}
      >
        <div className="w-1 h-1 bg-amber rounded-full" />
      </motion.div>

      {/* Centered Main Title - Anchored */}
      <div className="absolute z-30 pointer-events-none text-center mix-blend-difference">
        <h1 className="font-display text-[120px] md:text-[200px] leading-none font-bold tracking-tight text-white opacity-90">
          SABLE
        </h1>
        <p className="font-sans text-amber text-xs md:text-sm tracking-[0.8em] uppercase -mt-4 md:-mt-8 ml-4">
          Est. 2018 · NYC
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="text-white/50" />
      </div>

      {/* 
        MOBILE NOTE: On touch devices, hover won't work perfectly.
        Ideally we'd use a media query to just stack them or auto-animate,
        but for now the 50/50 default with touch-drag works okay as a "slider".
      */}
    </section>
  )
}

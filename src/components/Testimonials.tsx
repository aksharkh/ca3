import { useState, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sophie Laurent',
    role: 'Food Critic, The Culinary Review',
    quote: 'SABLE manages to be simultaneously intimate and grand. The Wagyu was the finest piece of beef I\'ve eaten in New York this year. The coffee programme alone warrants the trip.',
    rating: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Michelin Guide Inspector',
    quote: 'A remarkable balance of technical precision and genuine warmth. The foie gras parfait is exquisite, and the service team guided us through the evening with the grace of seasoned professionals.',
    rating: 5,
  },
  {
    name: 'Isabelle Fontaine',
    role: 'Lifestyle Editor, Vogue',
    quote: 'The most beautiful café I\'ve visited outside of Paris. The afternoon coffee ritual here — single-origin pour over, a slice of their kouign-amann — has become my weekly meditation.',
    rating: 5,
  },
  {
    name: 'James Worthington',
    role: 'Regular Guest',
    quote: 'Three years of dining here and every visit feels new. The menu rotates thoughtfully with the seasons, and the team always remembers your preferences. This is what hospitality should feel like.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const goTo = (index: number) => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrent((index + testimonials.length) % testimonials.length)
      setIsAnimating(false)
    }, 300)
  }

  useEffect(() => {
    const interval = setInterval(() => goTo(current + 1), 6000)
    return () => clearInterval(interval)
  }, [current])

  return (
    <section className="py-32 bg-obsidian relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      {/* Large decorative quote mark */}
      <div className="absolute top-16 left-8 font-display text-[300px] text-amber/5 leading-none select-none">"</div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-amber" />
            <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Guest Experiences</span>
            <div className="h-[1px] w-12 bg-amber" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-cream font-bold">
            What They Say
          </h2>
        </div>

        {/* Testimonial */}
        <div ref={ref} className="relative">
          <div
            className="text-center transition-all duration-300"
            style={{
              opacity: inView ? (isAnimating ? 0 : 1) : 0,
              transform: inView ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={16} className="text-amber fill-amber" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-cream italic leading-relaxed max-w-4xl mx-auto mb-12">
              "{testimonials[current].quote}"
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-[1px] bg-amber mb-2" />
              <p className="font-display text-lg text-amber">{testimonials[current].name}</p>
              <p className="font-sans text-[10px] text-cream/40 tracking-widest uppercase">{testimonials[current].role}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-16">
            <button
              onClick={() => goTo(current - 1)}
              className="p-3 border border-cream/20 text-cream/60 hover:border-amber hover:text-amber transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 ${
                    i === current
                      ? 'w-8 h-[2px] bg-amber'
                      : 'w-2 h-[2px] bg-cream/20 hover:bg-cream/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(current + 1)}
              className="p-3 border border-cream/20 text-cream/60 hover:border-amber hover:text-amber transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Awards / Press */}
        <div className="mt-24 pt-16 border-t border-cream/10">
          <p className="font-sans text-[10px] text-cream/30 tracking-widest uppercase text-center mb-10">As Featured In</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {['The New York Times', 'Food & Wine', 'Vogue', 'Michelin Guide', 'Eater NY', 'Bon Appétit'].map((pub) => (
              <span key={pub} className="font-display text-cream/25 text-lg hover:text-cream/50 transition-colors duration-300 cursor-default">
                {pub}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

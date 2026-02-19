import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { X } from 'lucide-react'

const galleryItems = [
  { label: 'Wagyu Striploin', tag: 'Signature Dish', emoji: '🥩', bg: 'linear-gradient(135deg, #3a1a0a 0%, #2d1a14 100%)', size: 'tall' },
  { label: 'Artisan Flat White', tag: 'Café', emoji: '☕', bg: 'linear-gradient(135deg, #2a1a0a 0%, #1a1208 100%)', size: 'normal' },
  { label: 'Garden Interior', tag: 'Ambiance', emoji: '🌿', bg: 'linear-gradient(135deg, #0a1a0a 0%, #0a120a 100%)', size: 'normal' },
  { label: 'Chocolate Sphere', tag: 'Dessert', emoji: '🍫', bg: 'linear-gradient(135deg, #1a0a0a 0%, #2a0a0a 100%)', size: 'wide' },
  { label: 'Sea Bass Perfection', tag: 'Chef\'s Table', emoji: '🐟', bg: 'linear-gradient(135deg, #0a1a2a 0%, #0a141e 100%)', size: 'normal' },
  { label: 'Truffle Risotto', tag: 'Vegetarian', emoji: '🍄', bg: 'linear-gradient(135deg, #1a1a0a 0%, #14140a 100%)', size: 'normal' },
  { label: 'Wine Cellar', tag: 'Curated Cellar', emoji: '🍷', bg: 'linear-gradient(135deg, #1a0a1a 0%, #14081a 100%)', size: 'tall' },
  { label: 'Burrata & Tomato', tag: 'Fresh & Seasonal', emoji: '🧀', bg: 'linear-gradient(135deg, #1a0a0a 0%, #1a0808 100%)', size: 'normal' },
]

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="gallery" className="py-32 bg-espresso relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-amber" />
              <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Visual Journey</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl text-cream font-bold">
              Gallery
            </h2>
          </div>
          <p className="font-body text-cream/50 text-lg max-w-xs leading-relaxed mt-4 md:mt-0">
            A feast for the eyes before the feast for the palate.
          </p>
        </div>

        {/* Masonry Grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelected(i)}
              className={`relative group cursor-pointer overflow-hidden ${
                item.size === 'tall' ? 'row-span-2' :
                item.size === 'wide' ? 'col-span-2' : ''
              }`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'scale(1)' : 'scale(0.95)',
                transition: `all 0.6s ease ${i * 80}ms`
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: item.bg,
                  minHeight: item.size === 'tall' ? '400px' : '200px'
                }}
              >
                {/* Content placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl md:text-8xl opacity-30 group-hover:opacity-50 transition-all duration-500 group-hover:scale-110 transform">{item.emoji}</span>
                  {/* Decorative border pattern */}
                  <div className="absolute inset-4 border border-amber/10 group-hover:border-amber/30 transition-colors duration-500" />
                  <div className="absolute inset-8 border border-amber/5 hidden md:block" />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-center">
                  <p className="font-display text-lg text-cream font-semibold px-4 text-center">{item.label}</p>
                  <p className="font-sans text-[10px] text-amber tracking-widest uppercase mt-2">{item.tag}</p>
                  <div className="mt-4 w-8 h-[1px] bg-amber mx-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-md flex items-center justify-center"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream hover:text-amber transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={28} />
          </button>
          <div className="text-center">
            <span className="text-[120px] md:text-[180px] block">{galleryItems[selected].emoji}</span>
            <p className="font-display text-3xl text-cream mt-4">{galleryItems[selected].label}</p>
            <p className="font-sans text-[10px] text-amber tracking-widest uppercase mt-2">{galleryItems[selected].tag}</p>
          </div>
        </div>
      )}
    </section>
  )
}

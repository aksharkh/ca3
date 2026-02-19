import { useState } from 'react'
import { useInView } from 'react-intersection-observer'

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Café', 'Cocktails']

const menuItems = [
  {
    category: 'Starters',
    name: 'Tuna Tartare',
    desc: 'Yellowfin tuna, avocado cream, yuzu ponzu, sesame, micro herbs',
    price: '$24',
    tag: 'Chef\'s Choice',
    emoji: '🐟',
    color: '#1a3a4a'
  },
  {
    category: 'Starters',
    name: 'Burrata & Heritage Tomatoes',
    desc: 'Fresh burrata, heirloom tomatoes, aged balsamic, basil oil, Maldon sea salt',
    price: '$19',
    tag: 'Seasonal',
    emoji: '🧀',
    color: '#3a1a1a'
  },
  {
    category: 'Starters',
    name: 'Foie Gras Parfait',
    desc: 'Duck foie gras, brioche toast, fig compote, Sauternes jelly, toasted hazelnuts',
    price: '$32',
    tag: 'Signature',
    emoji: '🦆',
    color: '#2a2a1a'
  },
  {
    category: 'Mains',
    name: 'Wagyu Striploin',
    desc: 'A5 wagyu 250g, bone marrow butter, truffle fries, red wine jus',
    price: '$89',
    tag: 'Premium',
    emoji: '🥩',
    color: '#3a1a1a'
  },
  {
    category: 'Mains',
    name: 'Pan-Seared Sea Bass',
    desc: 'Crispy skin bass, saffron bouillabaisse, fennel purée, sourdough croutons',
    price: '$48',
    tag: 'Popular',
    emoji: '🐟',
    color: '#1a3a4a'
  },
  {
    category: 'Mains',
    name: 'Wild Mushroom Risotto',
    desc: 'Arborio rice, porcini, chanterelle, black truffle, aged parmigiano',
    price: '$36',
    tag: 'Vegetarian',
    emoji: '🍄',
    color: '#2a2a1a'
  },
  {
    category: 'Mains',
    name: 'Roasted Duck Breast',
    desc: 'Cherry-glazed Peking duck, dauphinoise potato, wilted cavolo nero, jus',
    price: '$54',
    tag: 'Chef\'s Choice',
    emoji: '🦆',
    color: '#2a1a1a'
  },
  {
    category: 'Desserts',
    name: 'Valrhona Chocolate Sphere',
    desc: 'Dark chocolate shell, salted caramel, hazelnut praline, vanilla anglaise',
    price: '$18',
    tag: 'Signature',
    emoji: '🍫',
    color: '#2d1a0a'
  },
  {
    category: 'Desserts',
    name: 'Citrus Tart',
    desc: 'Lemon & yuzu curd, Italian meringue, candied zest, bergamot sorbet',
    price: '$16',
    tag: 'Seasonal',
    emoji: '🍋',
    color: '#2a2a1a'
  },
  {
    category: 'Café',
    name: 'Signature Flat White',
    desc: 'Single-origin Ethiopia Yirgacheffe, silky microfoam, served at 65°C',
    price: '$8',
    tag: 'Best Seller',
    emoji: '☕',
    color: '#2d1a0a'
  },
  {
    category: 'Café',
    name: 'Sable Cold Brew',
    desc: '18-hour cold brew, Madagascar vanilla, oat milk float, cacao nib',
    price: '$9',
    tag: 'House Special',
    emoji: '🧊',
    color: '#1a2a3a'
  },
  {
    category: 'Café',
    name: 'Ceremonial Matcha Latte',
    desc: 'Grade A ceremonial matcha from Uji, Japan, steamed oat or almond milk',
    price: '$8',
    tag: 'Vegan',
    emoji: '🍵',
    color: '#1a2a1a'
  },
  {
    category: 'Cocktails',
    name: 'Smoked Old Fashioned',
    desc: 'Bourbon, demerara, Angostura bitters, tableside cherry wood smoke',
    price: '$20',
    tag: 'Signature',
    emoji: '🥃',
    color: '#2d1a0a'
  },
  {
    category: 'Cocktails',
    name: 'Garden Negroni',
    desc: 'Hendricks gin, Campari, vermouth rosso, cucumber, fresh herb bouquet',
    price: '$18',
    tag: 'Popular',
    emoji: '🍸',
    color: '#1a3a2a'
  },
]

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="py-32 bg-obsidian relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-amber" />
            <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Culinary Experience</span>
            <div className="h-[1px] w-12 bg-amber" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-cream font-bold">
            Our Menu
          </h2>
          <p className="font-body text-cream/50 text-lg mt-4 max-w-lg mx-auto">
            Seasons inspire us. Craft defines us. Each dish is a conversation between
            land, sea, and the culinary arts.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-xs tracking-widest uppercase px-6 py-3 transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-amber text-obsidian border-amber'
                  : 'border-cream/20 text-cream/60 hover:border-amber/50 hover:text-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="group relative overflow-hidden border border-cream/5 card-hover cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${item.color} 0%, rgba(26,25,22,0.8) 100%)`,
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.6s ease ${i * 60}ms`
              }}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="p-6">
                {/* Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-[9px] text-amber tracking-widest uppercase border border-amber/30 px-2 py-1">
                    {item.tag}
                  </span>
                  <span className="text-2xl">{item.emoji}</span>
                </div>

                {/* Item info */}
                <h3 className="font-display text-xl text-cream font-semibold mb-2 group-hover:text-amber transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="font-body text-cream/50 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-cream/10">
                  <span className="font-display text-xl text-amber font-semibold">{item.price}</span>
                  <button className="font-sans text-[9px] text-cream/40 tracking-widest uppercase hover:text-amber transition-colors duration-300 group-hover:text-amber/80">
                    Add to Order →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full menu CTA */}
        <div className="text-center mt-16">
          <a href="#reserve" className="btn-outline inline-block">
            View Full Menu & Wine List
          </a>
        </div>
      </div>
    </section>
  )
}

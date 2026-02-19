import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref: leftRef, inView: leftVisible } = useInView({ threshold: 0.2, triggerOnce: true })
  const { ref: rightRef, inView: rightVisible } = useInView({ threshold: 0.2, triggerOnce: true })
  const { ref: statsRef, inView: statsVisible } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="about" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]">
        <svg viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="50%" y="50%" textAnchor="middle" fontSize="300" fill="#c8973c" fontFamily="serif">S</text>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-20">
          <div className="h-[1px] w-12 bg-amber" />
          <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Our Story</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left - Text Content */}
          <div
            ref={leftRef}
            className="transition-all duration-1000"
            style={{
              opacity: leftVisible ? 1 : 0,
              transform: leftVisible ? 'translateX(0)' : 'translateX(-60px)'
            }}
          >
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream font-bold leading-tight mb-8">
              Crafted with
              <span className="block italic text-gradient">Passion &</span>
              Precision.
            </h2>
            <div className="gold-line mb-8 w-24" />
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-6">
              SABLE was born from a singular obsession: to create a space where extraordinary food and
              exceptional coffee converge. Founded in 2018 by Chef Marcus Veil and master roaster
              Irina Calloway, we set out to challenge what a café-restaurant could be.
            </p>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-10">
              Our kitchen is a laboratory of flavour — where French technique meets Japanese precision,
              and locally-sourced ingredients are transformed into something transcendent. Every dish
              on our menu is the result of months of refinement, tasting, and reimagining.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-start gap-4">
                <div className="w-1 h-16 bg-amber flex-shrink-0 mt-1" />
                <div>
                  <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-2">Our Mission</p>
                  <p className="font-body text-cream/60 text-base leading-relaxed">To make every visit a cherished memory, through food that nourishes both body and soul.</p>
                </div>
              </div>
            </div>

            <a href="#menu" className="btn-primary inline-block mt-12">
              Discover Our Philosophy
            </a>
          </div>

          {/* Right - Visual Composition */}
          <div
            ref={rightRef}
            className="relative transition-all duration-1000"
            style={{
              opacity: rightVisible ? 1 : 0,
              transform: rightVisible ? 'translateX(0)' : 'translateX(60px)'
            }}
          >
            {/* Main card */}
            <div className="relative">
              <div className="aspect-[4/5] bg-espresso rounded-sm overflow-hidden relative">
                {/* Visual placeholder - coffee/food art */}
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(135deg, #2d2520 0%, #1a1410 50%, #3d2e22 100%)'
                }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="280" height="320" viewBox="0 0 280 320" fill="none">
                      {/* Plate */}
                      <ellipse cx="140" cy="200" rx="110" ry="90" stroke="#c8973c" strokeWidth="1" opacity="0.3"/>
                      <ellipse cx="140" cy="200" rx="90" ry="72" stroke="#c8973c" strokeWidth="0.5" opacity="0.2"/>
                      {/* Steam lines */}
                      <path d="M120 80 Q125 60 120 40" stroke="#c8973c" strokeWidth="1.5" opacity="0.4" strokeLinecap="round"/>
                      <path d="M140 70 Q148 45 140 25" stroke="#c8973c" strokeWidth="1.5" opacity="0.5" strokeLinecap="round"/>
                      <path d="M160 80 Q155 60 160 40" stroke="#c8973c" strokeWidth="1.5" opacity="0.4" strokeLinecap="round"/>
                      {/* Cup */}
                      <path d="M100 100 L108 200 H172 L180 100 Z" stroke="#c8973c" strokeWidth="1.5" fill="rgba(200,151,60,0.05)" opacity="0.8"/>
                      <path d="M100 100 Q140 115 180 100" stroke="#c8973c" strokeWidth="1.5" opacity="0.8"/>
                      <ellipse cx="140" cy="107" rx="40" ry="8" fill="rgba(200,151,60,0.15)" stroke="#c8973c" strokeWidth="0.8"/>
                      {/* Handle */}
                      <path d="M180 130 Q210 130 210 160 Q210 190 180 190" stroke="#c8973c" strokeWidth="1.5" fill="none" opacity="0.8"/>
                      {/* Saucer */}
                      <ellipse cx="140" cy="207" rx="58" ry="12" stroke="#c8973c" strokeWidth="1" fill="rgba(200,151,60,0.05)" opacity="0.6"/>
                      {/* Coffee swirl pattern */}
                      <path d="M130 107 Q140 100 150 107 Q158 115 148 120 Q138 125 132 118 Q128 112 134 108" stroke="#c8973c" strokeWidth="0.8" fill="none" opacity="0.4"/>
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: 'linear-gradient(transparent, rgba(10,9,8,0.8))' }}>
                  <p className="font-display text-sm text-amber italic">"The finest ingredients, treated with respect."</p>
                  <p className="font-sans text-[10px] text-cream/40 tracking-widest mt-1">— Chef Marcus Veil</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-amber rounded-full flex flex-col items-center justify-center shadow-2xl" style={{ boxShadow: '0 20px 60px rgba(200,151,60,0.4)' }}>
                <p className="font-display text-2xl text-obsidian font-bold">7+</p>
                <p className="font-sans text-[9px] text-obsidian/70 tracking-widest uppercase text-center leading-tight px-2">Years of<br/>Excellence</p>
              </div>

              {/* Small card */}
              <div className="absolute -top-8 -left-8 bg-espresso border border-amber/20 p-4 rounded-sm w-40">
                <p className="font-sans text-[8px] text-amber tracking-widest uppercase mb-2">Daily Special</p>
                <p className="font-display text-sm text-cream">Truffle Risotto</p>
                <p className="font-sans text-[10px] text-cream/40 mt-1">with aged parmesan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Value Pillars */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-32 pt-16 border-t border-cream/10"
        >
          {[
            {
              icon: '🌿',
              title: 'Farm to Table',
              desc: 'We partner directly with local farmers and sustainable producers, ensuring every ingredient is at peak freshness and supports our community.'
            },
            {
              icon: '☕',
              title: 'Artisan Coffee',
              desc: 'Our beans are single-origin, ethically sourced, and roasted in-house weekly. Every cup is a study in terroir and technique.'
            },
            {
              icon: '🍷',
              title: 'Curated Cellar',
              desc: 'Our sommelier-selected wine list spans three continents, with an emphasis on biodynamic and natural wines that complement our food beautifully.'
            }
          ].map((pillar, i) => (
            <div
              key={pillar.title}
              className="group transition-all duration-700"
              style={{
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${i * 200}ms`
              }}
            >
              <div className="text-4xl mb-6">{pillar.icon}</div>
              <h3 className="font-display text-xl text-cream font-semibold mb-4">{pillar.title}</h3>
              <p className="font-body text-cream/50 leading-relaxed">{pillar.desc}</p>
              <div className="h-[1px] w-0 bg-amber mt-6 transition-all duration-500 group-hover:w-12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    title: "Chef's Table",
    desc: 'An exclusive 8-seat experience at the heart of our kitchen. Watch our team create, ask questions, taste as we do. A 7-course journey with wine pairings.',
    price: 'From $280 per person',
    tag: 'Exclusive',
    available: 'Fri & Sat evenings only',
    emoji: '👨‍🍳',
    color: 'from-[#2d1a0a]'
  },
  {
    title: 'Sunday Jazz Brunch',
    desc: 'Live jazz quartet, bottomless mimosas, and our signature brunch menu featuring avocado toast, eggs Benedict, and housemade pastries.',
    price: 'From $65 per person',
    tag: 'Popular',
    available: 'Every Sunday, 10AM – 2PM',
    emoji: '🎷',
    color: 'from-[#1a1a2d]'
  },
  {
    title: 'Coffee Masterclass',
    desc: 'A 2-hour immersion with our head barista. Learn the art of espresso, latte art, and alternative brewing. Take home 200g of fresh-roasted beans.',
    price: '$120 per person',
    tag: 'Educational',
    available: 'Every Saturday, 10AM',
    emoji: '☕',
    color: 'from-[#1a2d1a]'
  },
  {
    title: 'Private Dining',
    desc: 'Host your celebration in our private dining room for up to 40 guests. Bespoke menus, dedicated sommelier, and full AV capabilities.',
    price: 'From $120 per person',
    tag: 'Events',
    available: 'Available 7 days a week',
    emoji: '🥂',
    color: 'from-[#2d1a1a]'
  },
]

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-32 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(200,151,60,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,151,60,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-amber" />
            <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Special Experiences</span>
            <div className="h-[1px] w-12 bg-amber" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-cream font-bold mb-4">
            Beyond the Meal
          </h2>
          <p className="font-body text-cream/50 text-lg max-w-xl mx-auto leading-relaxed">
            Curated experiences that transform dining into an art form.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`group relative overflow-hidden border border-cream/10 hover:border-amber/40 transition-all duration-500 card-hover bg-gradient-to-br ${exp.color} to-espresso`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${i * 150}ms`
              }}
            >
              <div className="absolute inset-0 bg-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-4xl">{exp.emoji}</span>
                  <span className="font-sans text-[9px] text-amber tracking-widest uppercase border border-amber/30 px-2 py-1">
                    {exp.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-cream font-bold mb-3 group-hover:text-amber transition-colors duration-300">
                  {exp.title}
                </h3>
                <p className="font-body text-cream/60 leading-relaxed mb-6">
                  {exp.desc}
                </p>

                <div className="pt-6 border-t border-cream/10 flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg text-amber">{exp.price}</p>
                    <p className="font-sans text-[10px] text-cream/40 tracking-wider mt-1">{exp.available}</p>
                  </div>
                  <a href="#reserve" className="btn-outline text-xs px-6 py-2">
                    Book →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

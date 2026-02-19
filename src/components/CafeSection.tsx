import { useInView } from 'react-intersection-observer'

const coffeeSpecialties = [
  {
    name: 'Ethiopia Yirgacheffe',
    origin: 'Single Origin · Natural Process',
    notes: 'Blueberry · Jasmine · Dark Chocolate',
    price: '$7',
    emoji: '☕'
  },
  {
    name: 'Colombia El Paraíso',
    origin: 'Single Origin · Washed',
    notes: 'Caramel · Red Apple · Brown Sugar',
    price: '$7',
    emoji: '☕'
  },
  {
    name: 'Sable House Blend',
    origin: 'Multi-Origin · Medium Roast',
    notes: 'Toffee · Walnut · Dark Cherry',
    price: '$6',
    emoji: '☕'
  },
]

const brewMethods = [
  { name: 'Espresso', desc: 'Classic 9-bar extraction, 25-second pull', price: '$4' },
  { name: 'Pour Over', desc: 'V60 or Chemex, 4-minute brew time', price: '$8' },
  { name: 'Cold Brew', desc: '18-hour slow extraction, served over ice', price: '$9' },
  { name: 'Siphon', desc: 'Theatre brewing, full immersion method', price: '$14' },
  { name: 'AeroPress', desc: 'Inverted method, smooth & bold', price: '$8' },
  { name: 'Flat White', desc: 'Double ristretto, silky steamed milk', price: '$8' },
]

export default function CafeSection() {
  const { ref: leftRef, inView: leftVisible } = useInView({ threshold: 0.2, triggerOnce: true })
  const { ref: rightRef, inView: rightVisible } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="cafe" className="py-32 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      {/* Ambient glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #c8973c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-amber" />
            <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Artisan Coffee</span>
            <div className="h-[1px] w-12 bg-amber" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-cream font-bold mb-4">
            The Café
          </h2>
          <p className="font-body text-cream/50 text-lg max-w-xl mx-auto leading-relaxed">
            Our café is a world unto itself. Beans roasted weekly. Baristas trained for months.
            Every cup a mediation on craft and origin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left - Coffee Origins */}
          <div
            ref={leftRef}
            className="transition-all duration-1000"
            style={{
              opacity: leftVisible ? 1 : 0,
              transform: leftVisible ? 'translateX(0)' : 'translateX(-60px)'
            }}
          >
            <h3 className="font-display text-2xl text-cream font-semibold mb-8">
              Current Offerings
              <span className="text-amber text-sm font-normal ml-2 italic">— rotating seasonally</span>
            </h3>

            <div className="space-y-4">
              {coffeeSpecialties.map((coffee) => (
                <div key={coffee.name} className="group border border-cream/10 p-6 hover:border-amber/40 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(200,151,60,0.05), transparent)' }} />
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-lg">{coffee.emoji}</span>
                        <p className="font-display text-lg text-cream group-hover:text-amber transition-colors duration-300">{coffee.name}</p>
                      </div>
                      <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-2">{coffee.origin}</p>
                      <p className="font-body text-cream/50 text-sm italic">{coffee.notes}</p>
                    </div>
                    <span className="font-display text-xl text-amber ml-4">{coffee.price}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Roasting info */}
            <div className="mt-8 p-6 border-l-2 border-amber bg-espresso/50">
              <p className="font-sans text-[9px] text-amber tracking-widest uppercase mb-2">In-House Roastery</p>
              <p className="font-body text-cream/60 leading-relaxed">
                Our roastery operates every Thursday morning. Guests are welcome to observe the
                roasting process and smell the fresh beans as they come off the drum. Whole beans
                available for purchase in our deli corner.
              </p>
            </div>
          </div>

          {/* Right - Brew Methods */}
          <div
            ref={rightRef}
            className="transition-all duration-1000"
            style={{
              opacity: rightVisible ? 1 : 0,
              transform: rightVisible ? 'translateX(0)' : 'translateX(60px)'
            }}
          >
            <h3 className="font-display text-2xl text-cream font-semibold mb-8">
              Brew Methods
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {brewMethods.map((method, i) => (
                <div
                  key={method.name}
                  className="group p-5 border border-cream/10 hover:border-amber/40 transition-all duration-300 relative overflow-hidden cursor-pointer card-hover"
                  style={{ background: 'rgba(45,37,32,0.5)' }}
                >
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
                  <p className="font-display text-base text-cream group-hover:text-amber transition-colors duration-300 mb-1">{method.name}</p>
                  <p className="font-sans text-[10px] text-cream/40 leading-relaxed mb-3">{method.desc}</p>
                  <p className="font-display text-amber">{method.price}</p>
                </div>
              ))}
            </div>

            {/* Café Hours */}
            <div className="mt-8 p-6" style={{ background: 'linear-gradient(135deg, rgba(200,151,60,0.1), transparent)', border: '1px solid rgba(200,151,60,0.2)' }}>
              <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-4">Café Hours</p>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', hours: '7:00 AM – 10:00 PM' },
                  { day: 'Saturday', hours: '8:00 AM – 11:00 PM' },
                  { day: 'Sunday', hours: '9:00 AM – 9:00 PM' },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between items-center">
                    <span className="font-sans text-xs text-cream/60">{day}</span>
                    <span className="font-display text-sm text-cream">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Coffee philosophy quote */}
        <div className="mt-24 text-center">
          <div className="gold-line mb-12" />
          <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl text-cream italic max-w-4xl mx-auto leading-tight">
            "Coffee is not a beverage. It is a conversation between the farmer's land, the roaster's flame, and the barista's hands."
          </blockquote>
          <p className="font-sans text-[10px] text-amber tracking-widest uppercase mt-6">— Irina Calloway, Head Roaster</p>
          <div className="gold-line mt-12" />
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react'

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', notes: ''
  })
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const times = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM']

  return (
    <section id="reserve" className="py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #1a1916 0%, #0a0908 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #c8973c, transparent)' }} />

      {/* Ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #c8973c, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left Info */}
          <div
            className="lg:col-span-2 transition-all duration-1000"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-40px)'
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-amber" />
              <span className="font-sans text-amber text-[10px] tracking-[0.5em] uppercase">Reservations</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-cream font-bold leading-tight mb-6">
              Join Us for
              <span className="block text-gradient italic">Dinner</span>
            </h2>
            <p className="font-body text-cream/60 text-lg leading-relaxed mb-12">
              Reserve your table for an evening of exceptional food, carefully crafted cocktails,
              and the warm ambiance of SABLE. We accommodate both intimate dinners and private
              celebrations.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                { icon: Calendar, title: 'Dining Hours', info: 'Lunch: 12PM–3PM · Dinner: 6PM–11PM' },
                { icon: Clock, title: 'Café Hours', info: 'Mon–Fri 7AM–10PM · Sat–Sun 8AM–9PM' },
                { icon: Users, title: 'Private Events', info: 'Available for groups of 12–40 guests' },
              ].map(({ icon: Icon, title, info }) => (
                <div key={title} className="flex items-start gap-4 p-4 border border-cream/10 hover:border-amber/30 transition-colors duration-300">
                  <div className="p-2 bg-amber/10 text-amber flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-1">{title}</p>
                    <p className="font-body text-cream/60 text-sm">{info}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact alternative */}
            <div className="mt-8 pt-8 border-t border-cream/10">
              <p className="font-sans text-[10px] text-cream/40 tracking-widest uppercase mb-2">Or Call Us Directly</p>
              <p className="font-display text-2xl text-amber">+1 (212) 555-0148</p>
              <p className="font-sans text-xs text-cream/40 mt-1">Available during business hours</p>
            </div>
          </div>

          {/* Right - Reservation Form */}
          <div
            className="lg:col-span-3 transition-all duration-1000"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(40px)',
              transitionDelay: '200ms'
            }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-amber/20" style={{ background: 'linear-gradient(135deg, rgba(200,151,60,0.05), transparent)' }}>
                <CheckCircle size={60} className="text-amber mb-6" />
                <h3 className="font-display text-3xl text-cream font-bold mb-4">Reservation Confirmed!</h3>
                <p className="font-body text-cream/60 text-lg leading-relaxed mb-4">
                  Thank you, <span className="text-amber">{form.name}</span>. Your table has been reserved.
                  We'll send a confirmation to <span className="text-amber">{form.email}</span>.
                </p>
                <p className="font-body text-cream/50 italic">We look forward to welcoming you to SABLE.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-8"
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300 placeholder:text-cream/30"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300 placeholder:text-cream/30"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300 placeholder:text-cream/30"
                      placeholder="+1 (___) ___-____"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Number of Guests *</label>
                    <select
                      required
                      value={form.guests}
                      onChange={e => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300"
                    >
                      {[1,2,3,4,5,6,7,8,10,12].map(n => (
                        <option key={n} value={n} className="bg-espresso">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Date *</label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={e => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Preferred Time *</label>
                    <select
                      required
                      value={form.time}
                      onChange={e => setForm({ ...form, time: e.target.value })}
                      className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300"
                    >
                      <option value="" className="bg-espresso">Select time</option>
                      {times.map(t => (
                        <option key={t} value={t} className="bg-espresso">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Special Occasion</label>
                  <select
                    value={form.occasion}
                    onChange={e => setForm({ ...form, occasion: e.target.value })}
                    className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300"
                  >
                    <option value="" className="bg-espresso">No special occasion</option>
                    <option value="birthday" className="bg-espresso">Birthday Celebration</option>
                    <option value="anniversary" className="bg-espresso">Anniversary</option>
                    <option value="proposal" className="bg-espresso">Marriage Proposal</option>
                    <option value="business" className="bg-espresso">Business Dinner</option>
                    <option value="other" className="bg-espresso">Other</option>
                  </select>
                </div>

                <div>
                  <label className="font-sans text-[10px] text-amber tracking-widest uppercase block mb-2">Additional Notes</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={e => setForm({ ...form, notes: e.target.value })}
                    className="w-full bg-espresso border border-cream/20 focus:border-amber text-cream px-4 py-3 font-body text-base outline-none transition-colors duration-300 resize-none placeholder:text-cream/30"
                    placeholder="Dietary requirements, allergies, or special requests..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full text-sm">
                  Confirm Reservation
                </button>

                <p className="font-sans text-[10px] text-cream/30 text-center">
                  By booking, you agree to our cancellation policy. Reservations held for 15 minutes.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

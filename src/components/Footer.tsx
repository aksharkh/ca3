import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-cream/10">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="font-display text-3xl font-bold tracking-[0.3em] text-cream">SABLE</p>
              <p className="font-sans text-amber text-[9px] tracking-[0.5em] uppercase mt-1">Fine Dining & Artisan Café</p>
            </div>
            <p className="font-body text-cream/50 leading-relaxed text-sm mb-8">
              A sanctuary for the discerning palate. Where seasonal ingredients meet culinary artistry, and every cup tells a story.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: '#' },
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="p-2 border border-cream/20 text-cream/50 hover:border-amber hover:text-amber transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-6">Navigate</p>
            <div className="space-y-3">
              {['Our Story', 'The Menu', 'Gallery', 'The Café', 'Reservations', 'Private Events', 'Gift Cards', 'Press'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-cream/50 hover:text-cream transition-colors duration-300 block text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-6">Hours</p>
            <div className="space-y-3">
              <div>
                <p className="font-sans text-[9px] text-cream/30 uppercase tracking-wider mb-1">Café</p>
                <p className="font-body text-cream/60 text-sm">Mon–Fri: 7AM – 10PM</p>
                <p className="font-body text-cream/60 text-sm">Sat: 8AM – 11PM</p>
                <p className="font-body text-cream/60 text-sm">Sun: 9AM – 9PM</p>
              </div>
              <div className="pt-3 border-t border-cream/10">
                <p className="font-sans text-[9px] text-cream/30 uppercase tracking-wider mb-1">Restaurant</p>
                <p className="font-body text-cream/60 text-sm">Lunch: 12PM – 3PM</p>
                <p className="font-body text-cream/60 text-sm">Dinner: 6PM – 11PM</p>
                <p className="font-body text-cream/60 text-sm">Closed Mondays</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-[10px] text-amber tracking-widest uppercase mb-6">Contact</p>
            <div className="space-y-4">
              <a href="#" className="flex items-start gap-3 group">
                <MapPin size={14} className="text-amber flex-shrink-0 mt-0.5" />
                <p className="font-body text-cream/50 text-sm group-hover:text-cream/80 transition-colors duration-300">
                  24 Fulton Street, Tribeca<br/>New York, NY 10013
                </p>
              </a>
              <a href="tel:+12125550148" className="flex items-center gap-3 group">
                <Phone size={14} className="text-amber flex-shrink-0" />
                <p className="font-body text-cream/50 text-sm group-hover:text-cream/80 transition-colors duration-300">
                  +1 (212) 555-0148
                </p>
              </a>
              <a href="mailto:hello@sable-nyc.com" className="flex items-center gap-3 group">
                <Mail size={14} className="text-amber flex-shrink-0" />
                <p className="font-body text-cream/50 text-sm group-hover:text-cream/80 transition-colors duration-300">
                  hello@sable-nyc.com
                </p>
              </a>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="font-sans text-[10px] text-cream/40 uppercase tracking-wider mb-3">Newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-charcoal border border-cream/20 focus:border-amber text-cream px-3 py-2 font-sans text-xs outline-none transition-colors duration-300 placeholder:text-cream/30"
                />
                <button className="bg-amber text-obsidian px-4 py-2 font-sans text-[9px] tracking-widest uppercase hover:bg-gold transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-cream/30 tracking-wider">
            © 2024 SABLE Fine Dining & Café. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((link) => (
              <a key={link} href="#" className="font-sans text-[10px] text-cream/30 hover:text-cream/60 transition-colors duration-300 tracking-wider">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

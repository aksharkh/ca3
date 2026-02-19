

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Story', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Café', href: '#cafe' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div className={`fixed top-6 left-0 right-0 z-50 flex justify-center transition-all duration-500 px-4 pointer-events-none ${
        scrolled ? 'translate-y-0 opacity-100' : 'translate-y-0 opacity-100' // Keeping it always visible for now, can adjust
      }`}>
        <nav className={`bg-obsidian/80 backdrop-blur-md border border-amber/20 rounded-full px-8 py-3 shadow-2xl shadow-black/50 pointer-events-auto transition-all duration-500 ${
          scrolled ? 'min-w-[320px] md:min-w-[600px]' : 'min-w-[90%] md:min-w-[800px]'
        } flex items-center justify-between`}>
          
          {/* Logo */}
          <a href="#" className="font-display text-xl md:text-2xl font-bold tracking-[0.1em] text-cream hover:text-amber transition-colors">
            SABLE
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`font-sans text-[10px] tracking-[0.2em] uppercase transition-all duration-300 hover:text-amber ${
                  activeLink === link.label ? 'text-amber' : 'text-cream/70'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
             <a
              href="#reserve"
              className="hidden md:block bg-amber text-obsidian font-sans text-[10px] font-bold tracking-widest uppercase px-5 py-2 rounded-full hover:bg-white transition-colors"
            >
              Reserve
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-cream hover:text-amber transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-xl transition-all duration-500 flex flex-col justify-center items-center ${
        mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl text-cream hover:text-amber transition-colors duration-300 transform hover:scale-105"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#reserve" 
            className="mt-8 px-8 py-3 border border-amber text-amber font-sans text-xs tracking-widest uppercase rounded-full hover:bg-amber hover:text-obsidian transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Reserve Table
          </a>
        </div>
      </div>
    </>
  )
}

import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Isabella Romano',
    location: 'Milan, Italy',
    emoji: '👩',
    rating: 5,
    date: 'November 2024',
    text: 'An absolute gem in the heart of the city. The truffle risotto transported me to another world entirely. Chef Marco\'s passion is evident in every single bite. The ambiance, the music, the service — all perfection. This is not just a restaurant, it\'s a destination.',
    tag: 'Fine Dining',
  },
  {
    name: 'James Wellington',
    location: 'London, UK',
    emoji: '🧑',
    rating: 5,
    date: 'October 2024',
    text: 'I have traveled to over 40 countries and eaten at many Michelin-starred restaurants, but Lumière holds a special place in my heart. Sofia\'s coffee is genuinely the best I\'ve ever tasted. The latte art was so beautiful I almost didn\'t want to drink it. Almost.',
    tag: 'Coffee Experience',
  },
  {
    name: 'Amélie Dubois',
    location: 'Paris, France',
    emoji: '👩‍🦰',
    rating: 5,
    date: 'December 2024',
    text: 'We came for our anniversary and the team went above and beyond. They had rose petals on the table, a personalized menu, and the most divine chocolate fondant. My husband proposed here last year and we return every year. This place is our love story.',
    tag: 'Special Occasion',
  },
  {
    name: 'Hiroshi Tanaka',
    location: 'Tokyo, Japan',
    emoji: '👨‍💼',
    rating: 5,
    date: 'September 2024',
    text: 'The Sunday brunch is an institution. We came as a group of 8 and every single person left completely satisfied. The variety, the quality, the bottomless mimosas — all incredible. The jazz trio playing in the corner made it an unforgettable Sunday morning.',
    tag: 'Sunday Brunch',
  },
  {
    name: 'Maria Santos',
    location: 'São Paulo, Brazil',
    emoji: '👩‍🦱',
    rating: 5,
    date: 'January 2025',
    text: 'The barista masterclass changed my life — not an exaggeration! Sofia taught us with such patience and passion. Now I wake up every morning excited to practice my pour-over technique. I\'ve also been back three times just for the cold brew float.',
    tag: 'Barista Workshop',
  },
  {
    name: 'David Chen',
    location: 'Singapore',
    emoji: '🧑‍💻',
    rating: 5,
    date: 'February 2025',
    text: 'Hosted our company dinner here for 20 people. The private dining room was stunning, the custom menu Chef Marco created for us was beyond expectations. Every colleague was raving about it for weeks. Already booked for our next annual dinner.',
    tag: 'Private Event',
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      }),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.section-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const next = () => setCurrent((current + 1) % reviews.length);
  const prev = () => setCurrent((current - 1 + reviews.length) % reviews.length);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section id="reviews" ref={sectionRef} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#1a0a00]" />
      <div className="orb absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#c8922a]/05" style={{ animationDuration: '25s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 section-reveal">
          <p className="font-sans text-xs text-[#c8922a] tracking-[0.4em] uppercase mb-4">Guest Voices</p>
          <h2 className="font-display text-5xl lg:text-7xl text-[#f5e6c8]">
            What They <span className="italic text-[#c8922a]">Say</span>
          </h2>
          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 mt-6 px-6 py-3 glass-card rounded-full">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="star fill-[#c8922a]" />
              ))}
            </div>
            <span className="font-display text-2xl text-[#c8922a] font-bold">4.98</span>
            <span className="font-sans text-sm text-[#f5e6c8]/50">from 2,847 reviews</span>
          </div>
        </div>

        {/* Featured review slider */}
        <div className="section-reveal mb-16">
          <div className="relative glass-card rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="orb absolute -top-20 -right-20 w-64 h-64 bg-[#c8922a]/08" />
            
            {/* Quote icon */}
            <Quote size={48} className="text-[#c8922a]/20 mb-6" />

            <div className="relative z-10">
              <p className="font-body text-xl md:text-2xl text-[#f5e6c8]/85 leading-relaxed italic mb-8 max-w-3xl">
                "{reviews[current].text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#c8922a]/20 flex items-center justify-center text-2xl border border-[#c8922a]/30">
                    {reviews[current].emoji}
                  </div>
                  <div>
                    <p className="font-display text-[#f5e6c8] font-semibold text-lg">{reviews[current].name}</p>
                    <p className="font-sans text-xs text-[#f5e6c8]/50">{reviews[current].location} · {reviews[current].date}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="star fill-[#c8922a]" />
                    ))}
                  </div>
                  <span className="text-xs font-sans text-[#c8922a] bg-[#c8922a]/10 px-3 py-1 rounded-full">
                    {reviews[current].tag}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-[#c8922a]/30 text-[#f5e6c8] flex items-center justify-center hover:bg-[#c8922a]/15 hover:border-[#c8922a] transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 h-2 bg-[#c8922a]' : 'w-2 h-2 bg-[#c8922a]/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-[#c8922a]/30 text-[#f5e6c8] flex items-center justify-center hover:bg-[#c8922a]/15 hover:border-[#c8922a] transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Review grid */}
        <div className="section-reveal grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((review, i) => (
            <div
              key={i}
              className={`testimonial-card rounded-2xl p-6 cursor-pointer ${i === current ? 'border-[#c8922a]/50' : ''}`}
              onClick={() => setCurrent(i)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#c8922a]/15 flex items-center justify-center text-lg border border-[#c8922a]/20">
                    {review.emoji}
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-[#f5e6c8]">{review.name}</p>
                    <p className="font-sans text-xs text-[#f5e6c8]/40">{review.location}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={10} className="star fill-[#c8922a]" />
                  ))}
                </div>
              </div>
              <p className="font-body text-sm text-[#f5e6c8]/65 leading-relaxed line-clamp-3 italic">
                "{review.text}"
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-sans text-[#c8922a]/70 bg-[#c8922a]/10 px-2 py-0.5 rounded-full">
                  {review.tag}
                </span>
                <span className="text-xs font-sans text-[#f5e6c8]/30">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

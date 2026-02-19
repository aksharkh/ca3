export default function Marquee() {
  const items = ['Fine Dining', '·', 'Artisan Coffee', '·', 'Seasonal Menu', '·', 'Private Events', '·', 'Curated Wine', '·', 'Farm to Table', '·', 'Award Winning', '·']

  return (
    <div className="bg-amber py-4 overflow-hidden relative">
      <div className="flex whitespace-nowrap" style={{
        animation: 'marquee 20s linear infinite'
      }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-sans text-obsidian text-[11px] tracking-[0.3em] uppercase mx-6 flex-shrink-0">
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

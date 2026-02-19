import { Star, Leaf, Award, Coffee } from 'lucide-react'

const features = [
  {
    icon: <Leaf className="w-6 h-6 text-amber" />,
    title: "Sustainably Sourced",
    desc: "Direct trade partnerships with ethical farms."
  },
  {
    icon: <Coffee className="w-6 h-6 text-amber" />,
    title: "Artisan Roasted",
    desc: "Small batches roasted daily for peak freshness."
  },
  {
    icon: <Award className="w-6 h-6 text-amber" />,
    title: "Award Winning",
    desc: "Recognized for excellence in culinary arts."
  },
  {
    icon: <Star className="w-6 h-6 text-amber" />,
    title: "Signature Experience",
    desc: "A dining atmosphere unlike any other."
  }
]

export default function Highlights() {
  return (
    <section className="bg-obsidian border-y border-amber/10 relative overflow-hidden">
      {/* Decorative background noise/grain if needed, reusing global class if possible */}
      
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-4 p-4 rounded-full border border-amber/20 bg-amber/5 group-hover:bg-amber/10 group-hover:scale-110 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="font-display text-lg text-cream mb-2 group-hover:text-amber transition-colors">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-cream/60 max-w-[200px] leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

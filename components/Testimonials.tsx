const testimonials = [
  {
    name: 'Mina Patel',
    role: 'VP of Operations, Northstar',
    quote: 'We replaced three brittle workflows in weeks and saw a 40% reduction in data delivery time.',
    initials: 'MP'
  },
  {
    name: 'Jordan Kim',
    role: 'COO, LayerOne AI',
    quote: 'The platform quietly handles all the messy validation work while our team focuses on growth.',
    initials: 'JK'
  },
  {
    name: 'Alicia Brooks',
    role: 'Head of Data, Brightlane',
    quote: 'Governance became simpler, faster, and genuinely delightful for every stakeholder.',
    initials: 'AB'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-label="Testimonials section" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">Trusted by teams building fast</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">Leaders rely on AxiomFlow to make every data handoff feel effortless.</h2>
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/95 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl">
        <div className="animate-[marquee_24s_linear_infinite] flex w-max gap-4">
          {[...testimonials, ...testimonials].map((item, index) => (
            <article key={`${item.name}-${index}`} className="w-[320px] rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-200">{item.initials}</div>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-600">{item.role}</p>
                </div>
              </div>
              <div className="mt-5 flex gap-1" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <svg key={starIndex} viewBox="0 0 20 20" className="h-4 w-4 fill-amber-400" aria-hidden="true">
                    <path d="M9.8 1.1 12.2 6l5.2.6-4 3.8 1.2 5.1-4.6-2.8-4.6 2.8 1.2-5.1-4-3.8 5.2-.6L9.8 1.1Z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">“{item.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

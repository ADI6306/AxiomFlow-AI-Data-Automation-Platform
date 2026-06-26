import Image from 'next/image';

export default function Hero() {
  return (
    <header id="hero" aria-label="Hero section" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(91,124,255,0.16),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(34,211,238,0.14),_transparent_28%)]" />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-20 lg:px-8">
        <nav className="sticky top-4 z-50 mb-8 flex flex-col gap-3 rounded-[1.5rem] border border-slate-200/80 bg-white/90 px-4 py-4 shadow-[0_18px_55px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-lg font-semibold text-brand-600">AI</div>
            <div>
              <p className="text-sm font-semibold text-slate-900">AxiomFlow</p>
              <p className="text-xs text-slate-500">AI Data Automation</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-slate-600 sm:justify-end">
            <a href="#features" className="min-h-[44px] rounded-full px-4 py-2 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900">Features</a>
            <a href="#pricing" className="min-h-[44px] rounded-full px-4 py-2 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900">Pricing</a>
            <a href="#testimonials" className="min-h-[44px] rounded-full px-4 py-2 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900">Stories</a>
          </div>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="max-w-3xl animate-[fadeInUp_500ms_ease-out_forwards] opacity-0">
            <p className="mb-4 inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Next-Gen AI Data Automation</p>
            <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-7xl">Automate your data operations with intelligence that compounds.</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-xl">AxiomFlow unifies ingestion, cleansing, governance, and downstream activation into a self-optimizing control plane for modern teams.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#pricing" className="w-full rounded-full bg-brand-500 px-6 py-3 text-center text-sm font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-brand-600 sm:w-auto">Book a demo</a>
              <a href="#features" className="w-full rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto">Explore platform</a>
            </div>
          </div>

          <div className="animate-[fadeInUp_500ms_ease-out_120ms_forwards] opacity-0">
            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-[0_20px_70px_rgba(15,23,42,0.16)] backdrop-blur-2xl">
              <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80" alt="Team reviewing AI analytics dashboard" width={800} height={640} priority className="h-[240px] w-full rounded-[1.5rem] object-cover sm:h-[320px] lg:h-[420px]" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

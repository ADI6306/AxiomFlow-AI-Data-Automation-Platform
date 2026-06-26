'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const features = [
  { title: 'Autonomous Pipelines', description: 'Deploy AI orchestrations that handle ingestion, cleaning, and enrichment without manual steps.', accent: 'from-brand-500/30 to-cyan-400/10' },
  { title: 'Guardrails', description: 'Policy-based controls keep every transformation auditable and compliant.', accent: 'from-fuchsia-500/20 to-brand-500/10' },
  { title: 'Live Intelligence', description: 'Surface anomalies and trends with streaming dashboards the moment data arrives.', accent: 'from-emerald-500/20 to-cyan-400/10' },
  { title: 'Agentic Ops', description: 'Give teams natural-language agents to plan, monitor, and improve workflows.', accent: 'from-amber-500/20 to-rose-500/10' },
  { title: 'Multi-Source Sync', description: 'Connect warehouses, CRMs, and cloud apps into a single trusted data fabric.', accent: 'from-sky-500/20 to-indigo-500/10' },
  { title: 'Instant Deployment', description: 'Push new automations safely across hybrid environments in minutes.', accent: 'from-violet-500/20 to-brand-500/10' }
] as const;

export default function BentoAccordion() {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const updateMode = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setMobileOpenIndex(activeIndexRef.current);
      }
    };

    updateMode();
    window.addEventListener('resize', updateMode);
    return () => window.removeEventListener('resize', updateMode);
  }, []);

  const desktopGrid = useMemo(() => {
    return [
      'md:col-span-2 md:row-span-2',
      'md:col-span-1 md:row-span-1',
      'md:col-span-1 md:row-span-1',
      'md:col-span-2 md:row-span-1',
      'md:col-span-1 md:row-span-1',
      'md:col-span-1 md:row-span-1'
    ];
  }, []);

  return (
    <section id="features" aria-label="Feature showcase" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">Capabilities</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">From raw pipelines to autonomous operations, all in one control plane.</h2>
      </div>

      {!isMobile ? (
        <div className="grid gap-4 md:grid-cols-3 md:grid-rows-3">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-[0_16px_45px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-200 ease-out hover:-translate-y-1 hover:border-brand-500/40 ${desktopGrid[index]}`}
              onMouseEnter={() => {
                activeIndexRef.current = index;
              }}
              onFocus={() => {
                activeIndexRef.current = index;
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent}`} />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">0{index + 1}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-700">{feature.description}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                  Explore <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {features.map((feature, index) => {
            const isOpen = mobileOpenIndex === index;
            return (
              <article key={feature.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90">
                <button type="button" className="flex w-full items-center justify-between px-4 py-4 text-left" onClick={() => {
                  activeIndexRef.current = index;
                  setMobileOpenIndex(isOpen ? null : index);
                }}>
                  <span className="text-lg font-semibold text-slate-900">{feature.title}</span>
                  <span className="text-xl text-brand-600">{isOpen ? '−' : '+'}</span>
                </button>
                <div className={`grid overflow-hidden transition-[max-height] duration-300 ease-in-out ${isOpen ? 'max-h-40' : 'max-h-0'}`}>
                  <p className="px-4 pb-4 text-sm leading-7 text-slate-600">{feature.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

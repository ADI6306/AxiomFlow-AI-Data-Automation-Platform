'use client';

import { memo, useRef } from 'react';
import type { BillingCycle, CurrencyCode } from '@/lib/pricingMatrix';
import BillingToggle from './BillingToggle';
import CurrencyToggle from './CurrencyToggle';
import PriceDisplay, { type PriceDisplayHandle } from './PriceDisplay';

const tiers = [
  { key: 'starter', name: 'Starter', description: 'For lean teams automating everyday workflows.', cta: 'Start free' },
  { key: 'pro', name: 'Pro', description: 'For scaling companies that need reliability and speed.', cta: 'Try Pro' },
  { key: 'enterprise', name: 'Enterprise', description: 'For regulated orgs with advanced governance.', cta: 'Book demo' }
] as const;

const PricingMatrix = memo(function PricingMatrix() {
  const priceRefs = useRef<Record<string, PriceDisplayHandle | null>>({});
  const selectionRef = useRef<{ currency: CurrencyCode; billing: BillingCycle }>({ currency: 'USD', billing: 'monthly' });

  const handleBillingChange = (value: BillingCycle) => {
    selectionRef.current.billing = value;
    Object.values(priceRefs.current).forEach((ref) => ref?.update('starter', selectionRef.current.currency, selectionRef.current.billing));
  };

  const handleCurrencyChange = (value: CurrencyCode) => {
    selectionRef.current.currency = value;
    Object.values(priceRefs.current).forEach((ref) => ref?.update('starter', selectionRef.current.currency, selectionRef.current.billing));
  };

  return (
    <section id="pricing" aria-label="Pricing section" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-20 sm:px-8 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">Pricing</p>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Choose the automation plane that fits your ambition.</h2>
          <p className="text-lg text-slate-700">Simple plans with enterprise-grade governance and instant deployment.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <BillingToggle value={selectionRef.current.billing} onChange={handleBillingChange} />
          <CurrencyToggle value={selectionRef.current.currency} onChange={handleCurrencyChange} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.key} className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">{tier.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{tier.description}</p>
              </div>
              <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{tier.key}</span>
            </div>
            <div className="mt-8 flex items-baseline gap-2">
              <span className="text-sm text-slate-700">{selectionRef.current.currency}</span>
              <PriceDisplay ref={(node) => { priceRefs.current[tier.key] = node; }} tier={tier.key} currency={selectionRef.current.currency} billing={selectionRef.current.billing} />
            </div>
            <p className="mt-2 text-sm text-slate-700">{selectionRef.current.billing === 'annual' ? 'Save 20% with annual billing' : 'Flexible monthly billing'}</p>
            <ul className="mt-8 space-y-3 text-sm text-slate-700">
              <li>• AI workflow orchestration</li>
              <li>• Real-time monitoring</li>
              <li>• SOC 2 ready controls</li>
            </ul>
            <button type="button" className="mt-8 w-full rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-3 text-sm font-semibold text-brand-700 transition-all duration-150 ease-out hover:bg-brand-500 hover:text-white">{tier.cta}</button>
          </article>
        ))}
      </div>
    </section>
  );
});

export default PricingMatrix;

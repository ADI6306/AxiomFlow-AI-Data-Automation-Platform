'use client';

import { useState } from 'react';
import type { BillingCycle } from '@/lib/pricingMatrix';

type BillingToggleProps = {
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
};

export default function BillingToggle({ value, onChange }: BillingToggleProps) {
  const [selected, setSelected] = useState<BillingCycle>(value);

  const handleToggle = (next: BillingCycle) => {
    setSelected(next);
    onChange(next);
  };

  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
      <button type="button" onClick={() => handleToggle('monthly')} className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 ease-out ${selected === 'monthly' ? 'bg-brand-500 text-white' : 'text-slate-700'}`}>
        Monthly
      </button>
      <button type="button" onClick={() => handleToggle('annual')} className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 ease-out ${selected === 'annual' ? 'bg-brand-500 text-white' : 'text-slate-700'}`}>
        Annual
      </button>
    </div>
  );
}

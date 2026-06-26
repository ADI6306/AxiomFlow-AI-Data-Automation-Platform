'use client';

import { useState } from 'react';
import type { CurrencyCode } from '@/lib/pricingMatrix';

type CurrencyToggleProps = {
  value: CurrencyCode;
  onChange: (value: CurrencyCode) => void;
};

const currencies: CurrencyCode[] = ['INR', 'USD', 'EUR'];

export default function CurrencyToggle({ value, onChange }: CurrencyToggleProps) {
  const [selected, setSelected] = useState<CurrencyCode>(value);

  const handleToggle = (next: CurrencyCode) => {
    setSelected(next);
    onChange(next);
  };

  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
      {currencies.map((option) => (
        <button key={option} type="button" onClick={() => handleToggle(option)} className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-150 ease-out ${selected === option ? 'bg-brand-500 text-white' : 'text-slate-700'}`}>
          {option}
        </button>
      ))}
    </div>
  );
}

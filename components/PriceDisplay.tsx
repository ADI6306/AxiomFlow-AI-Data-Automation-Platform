import { useImperativeHandle, useLayoutEffect, useRef, forwardRef } from 'react';
import type { BillingCycle, CurrencyCode } from '@/lib/pricingMatrix';
import { computePrice } from '@/lib/pricingMatrix';

export type PriceDisplayHandle = {
  update: (tier: 'starter' | 'pro' | 'enterprise', currency: CurrencyCode, billing: BillingCycle) => void;
};

type PriceDisplayProps = {
  tier: 'starter' | 'pro' | 'enterprise';
  currency: CurrencyCode;
  billing: BillingCycle;
};

const PriceDisplay = forwardRef<PriceDisplayHandle, PriceDisplayProps>(function PriceDisplay({ tier, currency, billing }, ref) {
  const valueRef = useRef<HTMLSpanElement | null>(null);

  const updateValue = (nextTier: 'starter' | 'pro' | 'enterprise', nextCurrency: CurrencyCode, nextBilling: BillingCycle) => {
    const price = computePrice(nextTier, nextCurrency, nextBilling);
    if (valueRef.current) {
      valueRef.current.textContent = price.formatted;
    }
  };

  useImperativeHandle(ref, () => ({ update: updateValue }));

  useLayoutEffect(() => {
    updateValue(tier, currency, billing);
  }, [tier, currency, billing]);

  return <span ref={valueRef} className="text-4xl font-semibold tracking-tight" />;
});

export default PriceDisplay;

export type BillingCycle = 'monthly' | 'annual';
export type CurrencyCode = 'INR' | 'USD' | 'EUR';

export type PricingMatrix = {
  starter: { base_usd: number; tariff: Record<CurrencyCode, number> };
  pro: { base_usd: number; tariff: Record<CurrencyCode, number> };
  enterprise: { base_usd: number; tariff: Record<CurrencyCode, number> };
};

export const PRICING_MATRIX: PricingMatrix = {
  starter: { base_usd: 29, tariff: { INR: 83.5, USD: 1, EUR: 0.92 } },
  pro: { base_usd: 79, tariff: { INR: 83.5, USD: 1, EUR: 0.92 } },
  enterprise: { base_usd: 199, tariff: { INR: 83.5, USD: 1, EUR: 0.92 } }
};

export function computePrice(tier: keyof PricingMatrix, currency: CurrencyCode, billing: BillingCycle) {
  const { base_usd, tariff } = PRICING_MATRIX[tier];
  const multiplier = billing === 'annual' ? 12 * 0.8 : 1;
  const amount = base_usd * tariff[currency] * multiplier;
  return {
    amount,
    currency,
    billing,
    formatted: new Intl.NumberFormat('en', {
      style: 'currency',
      currency: currency === 'INR' ? 'INR' : currency === 'EUR' ? 'EUR' : 'USD',
      maximumFractionDigits: currency === 'INR' ? 0 : 2
    }).format(amount)
  };
}

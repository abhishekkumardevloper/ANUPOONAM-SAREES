// =====================================================
// Shipping Service (Mock Phase)
// Future integration: Shiprocket API for serviceability,
// AWB generation, live courier tracking & WhatsApp alerts.
// =====================================================

export interface ShippingQuote {
  fee: number;
  isFree: boolean;
  estimatedDays: string;
  courierLabel: string;
  policyNote: string;
}

export const SAMPLE_FREE_SHIPPING_THRESHOLD = 4999;
export const SAMPLE_STANDARD_SHIPPING_FEE = 149;

export const ShippingService = {
  calculateSampleShipping(subtotal: number): ShippingQuote {
    if (subtotal === 0) {
      return {
        fee: 0,
        isFree: true,
        estimatedDays: '4–7 business days',
        courierLabel: 'Signature Insured Dispatch (Sample)',
        policyNote: 'Sample shipping policy for demo preview.',
      };
    }

    const isFree = subtotal >= SAMPLE_FREE_SHIPPING_THRESHOLD;
    return {
      fee: isFree ? 0 : SAMPLE_STANDARD_SHIPPING_FEE,
      isFree,
      estimatedDays: '4–7 business days',
      courierLabel: 'Signature Insured Dispatch (Sample)',
      policyNote: isFree
        ? 'Complimentary sample shipping applied on orders above ₹4,999.'
        : `Sample shipping fee ₹${SAMPLE_STANDARD_SHIPPING_FEE}. Free above ₹4,999.`,
    };
  },
};

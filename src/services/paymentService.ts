import type { PaymentMethod } from '../types';

// =====================================================
// Payment Service (Mock Phase)
// Future integration: Razorpay Checkout SDK & server-side
// signature verification via Supabase Edge Functions.
// Do NOT collect or store real payment credentials in mock phase.
// =====================================================

export interface MockPaymentResult {
  success: boolean;
  transactionId: string;
  method: PaymentMethod;
  status: 'paid' | 'pending';
  message: string;
}

export const PaymentService = {
  async simulatePayment(
    method: PaymentMethod,
    amount: number
  ): Promise<MockPaymentResult> {
    await new Promise((resolve) => setTimeout(resolve, 650));

    const txRef = `MOCK-TXN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    if (method === 'cod') {
      return {
        success: true,
        transactionId: txRef,
        method,
        status: 'pending',
        message: `Demo COD order confirmed for ₹${amount.toLocaleString('en-IN')}.`,
      };
    }

    return {
      success: true,
      transactionId: txRef,
      method,
      status: 'paid',
      message: `Demo ${method.toUpperCase()} payment simulated for ₹${amount.toLocaleString('en-IN')}.`,
    };
  },
};

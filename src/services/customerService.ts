import type { Customer, Address } from '../types';
import { INITIAL_CUSTOMERS } from '../data/customers';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Customer Service (Mock implementation)
// Future integration: Supabase Auth & `customers` profile table
// =====================================================

const CUSTOMERS_KEY = 'anupoonam_customers_v1';

export const CustomerService = {
  getAll(): Customer[] {
    return readStorage<Customer[]>(CUSTOMERS_KEY, INITIAL_CUSTOMERS);
  },

  saveAll(customers: Customer[]): void {
    writeStorage(CUSTOMERS_KEY, customers);
  },

  upsertFromOrder(payload: {
    name: string;
    email: string;
    phone: string;
    address: Address;
    orderTotal: number;
  }): Customer {
    const all = this.getAll();
    const now = new Date().toISOString();
    const existing = all.find(
      (c) => c.email.toLowerCase() === payload.email.toLowerCase()
    );

    if (existing) {
      const updatedCustomer: Customer = {
        ...existing,
        name: payload.name,
        phone: payload.phone,
        address: payload.address,
        orderCount: existing.orderCount + 1,
        totalValue: existing.totalValue + payload.orderTotal,
        lastOrderDate: now,
      };
      this.saveAll(all.map((c) => (c.id === existing.id ? updatedCustomer : c)));
      return updatedCustomer;
    }

    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address,
      orderCount: 1,
      totalValue: payload.orderTotal,
      lastOrderDate: now,
      createdAt: now,
      isActive: true,
    };
    this.saveAll([newCustomer, ...all]);
    return newCustomer;
  },
};

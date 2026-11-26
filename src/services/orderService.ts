import type { Order, OrderStatus } from '../types';
import { INITIAL_ORDERS } from '../data/orders';
import { readStorage, writeStorage } from './storage';

// =====================================================
// Order Service (Mock implementation)
// Future integration: Supabase `orders`, `order_items`,
// Email & WhatsApp notification webhooks.
// =====================================================

const ORDERS_KEY = 'anupoonam_orders_v3';

export const OrderService = {
  getAll(): Order[] {
    const stored = readStorage<Order[]>(ORDERS_KEY, INITIAL_ORDERS);
    return [...stored].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  saveAll(orders: Order[]): void {
    writeStorage(ORDERS_KEY, orders);
  },

  getById(id: string): Order | undefined {
    return this.getAll().find((o) => o.id.toLowerCase() === id.toLowerCase());
  },

  create(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>): Order {
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const now = new Date().toISOString();
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${randomCode}`,
      createdAt: now,
      updatedAt: now,
      statusHistory: [
        {
          status: orderData.orderStatus,
          timestamp: now,
          note: 'Sample order placed via storefront demo checkout',
        },
      ],
    };

    const existing = this.getAll();
    this.saveAll([newOrder, ...existing]);
    return newOrder;
  },

  updateStatus(
    id: string,
    status: OrderStatus,
    note?: string,
    trackingInfo?: { trackingNumber?: string; shippingPartner?: string }
  ): Order[] {
    const now = new Date().toISOString();
    const all = this.getAll();
    const updated = all.map((order) => {
      if (order.id !== id) return order;
      return {
        ...order,
        orderStatus: status,
        updatedAt: now,
        trackingNumber: trackingInfo?.trackingNumber ?? order.trackingNumber,
        shippingPartner: trackingInfo?.shippingPartner ?? order.shippingPartner,
        statusHistory: [
          ...order.statusHistory,
          { status, timestamp: now, note: note || `Status updated to ${status.replace(/_/g, ' ')}` },
        ],
      };
    });
    this.saveAll(updated);
    return updated;
  },
};

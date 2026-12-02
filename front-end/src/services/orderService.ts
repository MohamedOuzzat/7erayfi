import { apiRequest } from "@/services/apiClient";
import type { CartItem, OrderSummary } from "@/types/craft";

export interface CheckoutPayload {
  customerName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: "card" | "cod";
  items: CartItem[];
}

export const orderService = {
  async placeOrder(payload: CheckoutPayload): Promise<OrderSummary> {
    const subtotalMad = payload.items.reduce(
      (sum, item) => sum + item.product.priceMad * item.quantity,
      0
    );
    const shippingMad = subtotalMad >= 1500 ? 0 : 65;
    const totalMad = subtotalMad + shippingMad;

    // Hook ready for Laravel `POST /api/products/{id}/purchase`
    for (const item of payload.items) {
      await apiRequest(`/products/${item.product.id}/purchase`, {
        method: "POST",
        body: JSON.stringify({ quantity: item.quantity }),
      });
    }

    return {
      orderNumber: `7RF-${Math.floor(100000 + Math.random() * 899999)}`,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      city: payload.city,
      address: payload.address,
      paymentMethod: payload.paymentMethod,
      items: payload.items,
      subtotalMad,
      shippingMad,
      totalMad,
    };
  },

  async sendMessageToArtisan(artisanId: number, message: string): Promise<{ sent: boolean }> {
    await apiRequest("/messages", {
      method: "POST",
      body: JSON.stringify({ receiver_id: artisanId, content: message }),
    });
    return { sent: true };
  },
};

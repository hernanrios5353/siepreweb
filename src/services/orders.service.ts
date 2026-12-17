import { request } from './http';
import type {
  CreateOrderDto,
  Order,
  UpdateOrderStatusDto,
} from '@/types/order';

export function listOrders(): Promise<Order[]> {
  return request<Order[]>('/orders');
}

export function createOrder(dto: CreateOrderDto): Promise<Order> {
  return request<Order>('/orders', { method: 'POST', body: dto });
}

export function updateOrderStatus(
  code: string,
  dto: UpdateOrderStatusDto,
): Promise<Order> {
  return request<Order>(`/orders/${code}/status`, { method: 'PATCH', body: dto });
}

export function deleteOrder(code: string): Promise<{ message: string }> {
  return request<{ message: string }>(`/orders/${code}`, { method: 'DELETE' });
}
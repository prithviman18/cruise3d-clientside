import axiosClient from '@/api/axiosClient';

import type { CheckoutFormData, Order, OrderStatus } from './types';

export type CreateOrderPayload = CheckoutFormData;

export interface AdminOrderQueryParams {
  status?: OrderStatus;
}

export interface UpdateOrderStatusPayload {
  status: OrderStatus;
}

export async function createOrder(payload: CreateOrderPayload) {
  return axiosClient.post<Order>('/orders', payload);
}

export async function getMyOrders() {
  return axiosClient.get<Order[]>('/orders/my');
}

export async function getMyOrderById(orderId: string) {
  return axiosClient.get<Order>(`/orders/my/${orderId}`);
}

export async function getAdminOrders(params?: AdminOrderQueryParams) {
  return axiosClient.get<Order[]>('/orders', { params });
}

export async function updateOrderStatus(orderId: string, payload: UpdateOrderStatusPayload) {
  return axiosClient.put<Order>(`/orders/${orderId}/status`, payload);
}

import axiosClient from '@/api/axiosClient';

import type { CartItem } from './types';

export interface AddToCartPayload {
  productId: string;
  quantity: number;
  colorId?: string;
}

export interface UpdateCartItemPayload {
  quantity: number;
}

export async function getCart() {
  return axiosClient.get<CartItem[]>('/cart');
}

export async function addToCart(payload: AddToCartPayload) {
  return axiosClient.post<CartItem>('/cart', payload);
}

export async function updateCartItem(cartId: string, payload: UpdateCartItemPayload) {
  return axiosClient.put<CartItem>(`/cart/${cartId}`, payload);
}

export async function removeCartItem(cartId: string) {
  return axiosClient.delete<void>(`/cart/${cartId}`);
}

export async function clearCart() {
  return axiosClient.delete<void>('/cart');
}

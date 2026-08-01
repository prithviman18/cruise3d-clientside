import axiosClient from '@/api/axiosClient';
import type { PaginatedResponse } from '@/types/api';

import type { Product } from './types';

export interface ProductColorInput {
  colorName: string;
  colorHex: string;
  stockOverride?: number;
  sortOrder?: number;
}

export interface ProductSpecInput {
  specKey: string;
  specValue: string;
  sortOrder?: number;
}

export interface ProductImageInput {
  url: string;
  isPrimary?: boolean;
  sortOrder?: number;
  productColorId?: string;
}

export interface ProductQueryParams {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
  featured?: boolean;
  bestsellers?: boolean;
  inStockOnly?: boolean;
}

export interface ProductCreatePayload {
  title: string;
  sku: string;
  price: number;
  stock?: number;
  categoryId?: string;
  description?: string;
  material?: string;
  weightGrams?: number;
  dimensions?: string;
  estimatedDelivery?: string;
  colorType: 'fixed' | 'custom';
  defaultColorName?: string;
  defaultColorHex?: string;
  colors?: ProductColorInput[];
  images?: ProductImageInput[];
  specs?: ProductSpecInput[];
  isFeatured?: boolean;
  isBestseller?: boolean;
  isActive?: boolean;
}

export type ProductUpsertPayload = ProductCreatePayload;

export type ProductListResponse = PaginatedResponse<Product> | Product[];

export async function getProducts(params?: ProductQueryParams) {
  return axiosClient.get<ProductListResponse>('/products', { params });
}

export async function getFeaturedProducts() {
  return axiosClient.get<Product[]>('/products/featured');
}

export async function getBestsellers() {
  return axiosClient.get<Product[]>('/products/bestsellers');
}

export async function getProductById(id: string) {
  return axiosClient.get<Product>(`/products/${id}`);
}

export async function createProduct(payload: ProductCreatePayload) {
  return axiosClient.post<Product>('/products', payload);
}

export async function updateProduct(id: string, payload: Partial<ProductUpsertPayload>) {
  return axiosClient.put<Product>(`/products/${id}`, payload);
}

export async function deleteProduct(id: string) {
  return axiosClient.delete<void>(`/products/${id}`);
}

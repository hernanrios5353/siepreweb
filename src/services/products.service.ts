import { request } from './http';
import type { CreateProductDto, Product, UpdateProductDto } from '@/types/product';

export function listProducts(): Promise<Product[]> {
  return request<Product[]>('/products');
}

export function createProduct(dto: CreateProductDto): Promise<Product> {
  return request<Product>('/products', { method: 'POST', body: dto });
}

export function updateProduct(id: string, dto: UpdateProductDto): Promise<Product> {
  return request<Product>(`/products/${id}`, { method: 'PATCH', body: dto });
}

export function deleteProduct(id: string): Promise<{ message: string }> {
  return request<{ message: string }>(`/products/${id}`, { method: 'DELETE' });
}
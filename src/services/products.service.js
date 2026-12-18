import { request } from './http';
export function listProducts() {
    return request('/products');
}
export function createProduct(dto) {
    return request('/products', { method: 'POST', body: dto });
}
export function updateProduct(id, dto) {
    return request(`/products/${id}`, { method: 'PATCH', body: dto });
}
export function deleteProduct(id) {
    return request(`/products/${id}`, { method: 'DELETE' });
}

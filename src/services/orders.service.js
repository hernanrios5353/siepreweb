import { request } from './http';
export function listOrders() {
    return request('/orders');
}
export function createOrder(dto) {
    return request('/orders', { method: 'POST', body: dto });
}
export function updateOrderStatus(code, dto) {
    return request(`/orders/${code}/status`, { method: 'PATCH', body: dto });
}
export function deleteOrder(code) {
    return request(`/orders/${code}`, { method: 'DELETE' });
}

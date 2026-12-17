export type OrderStatus = 'Pendiente' | 'Procesando' | 'Enviado' | 'Entregado';

export interface Order {
  id: string;
  code: string;
  customer: string;
  date: string;
  total: number;
  status: OrderStatus;
}

export interface CreateOrderDto {
  customerName: string;
  total: number;
}

export interface UpdateOrderStatusDto {
  status: OrderStatus;
}
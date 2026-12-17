export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDto {
  name: string;
  category: string;
  stock: number;
  price: number;
}

export type UpdateProductDto = Partial<CreateProductDto>;
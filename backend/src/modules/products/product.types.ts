export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductListParams {
  page: number;
  limit: number;
  sort: 'price' | 'created_at';
  order: 'asc' | 'desc';
  category?: string;
}

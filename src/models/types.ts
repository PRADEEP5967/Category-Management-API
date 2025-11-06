export interface Category {
  id?: number;
  name: string;
  image?: string;
  description?: string;
  tax_applicability: boolean;
  tax?: number;
  tax_type?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface SubCategory {
  id?: number;
  category_id: number;
  name: string;
  image?: string;
  description?: string;
  tax_applicability?: boolean;
  tax?: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface Item {
  id?: number;
  category_id?: number;
  sub_category_id?: number;
  name: string;
  image?: string;
  description?: string;
  tax_applicability: boolean;
  tax?: number;
  base_amount: number;
  discount: number;
  total_amount: number;
  created_at?: Date;
  updated_at?: Date;
}

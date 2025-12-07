export interface Product {
  id: string;
  name: string;
  thumb: string;
  idNumber: string;
  type: string;
  category: string;
  price: string;
  createdAt: string;
  isActive: boolean;
}

export type ProductStatusType = "active" | "inactive";

export interface ProductDetails {
  name: string;
  thumb: string;
  idNumber: string;
  type: string;
  category: string;
  price: string;
  createdAt: string;
  isActive: boolean;
  desc: string;
}
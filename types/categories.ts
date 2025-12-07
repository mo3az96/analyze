export interface Category {
  id: string;
  name: string;
  thumb: string;
  idNumber: string;
  description: string;
  createdAt: string;
  type: string;
  isActive: boolean;
  productCount: number;
}

export type CategoryStatusType = "active" | "inactive";

export interface CategoryDetails {
  name: string;
  thumb: string;
  idNumber: string;
  type: string;
  createdAt: string;
  isActive: boolean;
  desc: string;
  productCount: string;
}
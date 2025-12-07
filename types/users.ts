export interface User {
  id: string;
  name: string;
  avatar: string;
  idNumber: string;
  email: string;
  phone: string;
  createdAt: string;
  type: string;
  ordersCount: number;
  lastLoginAt: string;
  isActive: boolean;
}

export type CategoryStatusType = "active" | "inactive";

export interface UserDetails {
  name: string;
  avatar: string;
  idNumber: string;
  email: string;
  phone: string;
  createdAt: string;
  type: string;
  isActive: boolean;
}

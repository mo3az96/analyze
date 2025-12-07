export type OrderStatusType =
  | "pending"
  | "in-progress"
  | "completed"
  | "draft";

export interface OrderStatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  products: string[];
  user: {
    name: string;
    avatarUrl?: string;
  };
  orderDateTime: string;
  daysOfOrder: string[];
  location: string;
  price: string;
  status: OrderStatusType;
}

export interface OrderStatusBadgeProps {
  status: OrderStatusType;
  className?: string;
}
import { cn } from "@/lib/utils";
import type {
  OrderStatusType,
  OrderStatusConfig,
  OrderStatusBadgeProps,
} from "@/types/orders";

const statusConfig: Record<OrderStatusType, OrderStatusConfig> = {
  pending: {
    label: "قيد الانتظار",
    bgColor: "bg-[#F9B90829]",
    textColor: "text-[#F0AA26]",
  },
  "in-progress": {
    label: "قيد التنفيذ",
    bgColor: "bg-[#3790AB29]",
    textColor: "text-[#3790AB]",
  },
  completed: {
    label: "مكتمل",
    bgColor: "bg-[#27AE6029]",
    textColor: "text-[#27AE60]",
  },
  draft: {
    label: "مسودة",
    bgColor: "bg-[#919EAB29]",
    textColor: "text-[#919EAB]",
  },
};

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold h-[35px] px-3 text-sm",
        config.bgColor,
        config.textColor,
        className
      )}
    >
      <span>{config.label}</span>
    </div>
  );
}

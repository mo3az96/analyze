import { cn } from "@/lib/utils";
import type { TicketStatusConfig, TicketStatusType } from "@/types/tickets";

const ticketStatusConfig: Record<TicketStatusType, TicketStatusConfig> = {
  resolved: {
    label: "تم الحل",
    bgColor: "bg-emerald-50",
    textColor: "text-[#57BC6C]",
  },
  pending: {
    label: "قيد الانتظار",
    bgColor: "bg-yellow-50",
    textColor: "text-[#EAA65D]",
  },
  closed: {
    label: "مغلقة",
    bgColor: "bg-violet-50",
    textColor: "text-[#6C3CF0]",
  },
  "in-progress": {
    label: "قيد التنفيذ",
    bgColor: "bg-sky-100",
    textColor: "text-[#008AF5]",
  },
  rejected: {
    label: "مرفوضة",
    bgColor: "bg-rose-50",
    textColor: "text-[#D57463]",
  },
};

interface TicketStatusBadgeProps {
  status: TicketStatusType;
  className?: string;
}

export function TicketStatusBadge({
  status,
  className,
}: TicketStatusBadgeProps) {
  const config = ticketStatusConfig[status];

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

import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock5,
  ScanSearch,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type StatusType =
  | "pending"
  | "failed"
  | "success"
  | "in-progress"
  | "in-review"
  | "expired"
  | "submitted";

interface StatusConfig {
  label: string;
  icon: LucideIcon;
  bgColor: string;
  textColor: string;
}

const statusConfig: Record<StatusType, StatusConfig> = {
  pending: {
    label: "Pending",
    icon: TriangleAlert,
    bgColor: "bg-orange-50",
    textColor: "text-[#EAA65D]",
  },
  failed: {
    label: "Failed",
    icon: CircleX,
    bgColor: "bg-rose-50",
    textColor: "text-[#D57463]",
  },
  success: {
    label: "Success",
    icon: CircleCheck,
    bgColor: "bg-emerald-50",
    textColor: "text-[#57BC6C]",
  },
  "in-progress": {
    label: "In progress",
    icon: CircleDashed,
    bgColor: "bg-sky-100",
    textColor: "text-[#008AF5]",
  },
  "in-review": {
    label: "In review",
    icon: ScanSearch,
    bgColor: "bg-yellow-50",
    textColor: "text-[#F0B13D]",
  },
  expired: {
    label: "Expired",
    icon: Clock5,
    bgColor: "bg-zinc-100",
    textColor: "text-[#777777]",
  },
  submitted: {
    label: "Submitted",
    icon: Clock5,
    bgColor: "bg-violet-50",
    textColor: "text-[#6C3CF0]",
  },
};

interface StatusBadgeProps {
  status: StatusType;
  children?: ReactNode;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
}

const StatusBadge = ({
  status,
  children,
  label,
  size = "md",
  className,
  showIcon = true,
}: StatusBadgeProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;
  const displayLabel = children ?? label ?? config.label;

  const sizeClasses = {
    sm: "h-[28px] px-2 text-xs",
    md: "h-[35px] px-3 text-sm",
    lg: "h-[42px] px-4 text-base",
  };

  const iconSizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold",
        config.bgColor,
        config.textColor,
        sizeClasses[size],
        className
      )}
    >
      <span>{displayLabel}</span>
      {showIcon && (
        <Icon
          className={cn("shrink-0", iconSizeClasses[size], "mr-2")}
          strokeWidth={3}
        />
      )}
    </div>
  );
};

export default StatusBadge;

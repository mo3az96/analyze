import { useState } from "react";
import { cn } from "@/lib/utils";

export type StatusToggleType = "active" | "inactive";

interface StatusToggleProps {
  status: StatusToggleType;
  activeLabel?: string;
  inactiveLabel?: string;
  onChange?: (newStatus: StatusToggleType) => void;
  className?: string;
}

export function StatusToggle({
  status,
  activeLabel = "نشط",
  inactiveLabel,
  onChange,
  className,
}: StatusToggleProps) {
  const [currentStatus, setCurrentStatus] = useState<StatusToggleType>(status);

  const isActive = currentStatus === "active";

  const handleToggle = () => {
    const newStatus = isActive ? "inactive" : "active";
    setCurrentStatus(newStatus);
    onChange?.(newStatus);
  };

  return (
    <div className={cn("flex items-center gap-[9px]", className)}>
      <button
        onClick={handleToggle}
        className={cn(
          "relative w-[25px] h-[16px] rounded-full transition-colors duration-300 flex items-center cursor-pointer",
          isActive ? "bg-[#27AE60]" : "bg-[#BDBDBD]"
        )}
      >
        <span
          className={cn(
            "absolute [inset-block:3px] left-[3px] w-[10px] h-[10px] rounded-full bg-white transition-transform duration-300",
            isActive ? "translate-x-[9px]" : "translate-x-0"
          )}
        />
      </button>

      <span
        className={cn(
          "text-[14px]",
          isActive ? "text-[#303030]" : "text-[#737373]"
        )}
      >
        {isActive ? activeLabel : inactiveLabel || activeLabel}
      </span>
    </div>
  );
}

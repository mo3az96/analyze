import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DataFieldProps {
  label: string;
  value: string;
  children?: ReactNode;
}

export const DataField: React.FC<DataFieldProps> = ({
  label,
  value,
  children,
}) => (
  <div className="flex items-center gap-[8px] text-[14px] mb-[8px]">
    <span className="text-[#666666] w-[150px]">{label}</span>
    <strong
      className={cn(
        "font-bold text-[#303030] min-w-[150px]",
        children && "[margin-inline-end:16px]"
      )}
    >
      {value}
    </strong>
    {children}
  </div>
);

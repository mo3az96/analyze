import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InformationItemProps {
  label: string;
  value: string;
  dir?: string;
  children?: ReactNode;
}

export const InformationItem: React.FC<InformationItemProps> = ({
  label,
  value,
  dir,
  children,
}) => (
  <div className="flex items-center gap-[8px] text-[14px] m-0">
    <span className="text-[#666666] w-[95px]">{label}</span>
    <strong
      dir={dir}
      className={cn(
        "font-bold text-[#303030]",
        children && "[margin-inline-end:16px]"
      )}
    >
      {value}
    </strong>
    {children}
  </div>
);

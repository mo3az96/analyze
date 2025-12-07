import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components";
import { cn } from "@/lib/utils";

interface StatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

interface StatusSelectProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  className?: string;
  label?: string;
  labels: Record<T, StatusConfig>;
}

export function StatusSelect<T extends string>({
  value,
  onChange,
  className,
  label,
  labels,
}: StatusSelectProps<T>) {
  const config = labels[value];
  const displayLabel = label ?? config?.label ?? value;

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn(
          "w-[120px] !h-[44px] rounded-[8px] border border-info bg-white",
          "flex items-center justify-center py-0 px-[6px] ",
          className
        )}
      >
        <span
          className={cn(
            "h-[32px] w-[82px] rounded-[8px] text-[14px] font-bold flex items-center justify-center",
            config?.bgColor ?? "bg-info-8",
            config?.textColor ?? "text-info"
          )}
        >
          {displayLabel}
        </span>
      </SelectTrigger>

      <SelectContent className="rounded-xl">
        {Object.keys(labels).map((key) => {
          const status = key as T;
          const itemConfig = labels[status];

          return (
            <SelectItem key={status} value={status} className="cursor-pointer">
              <div
                className={cn(
                  "h-[32px] w-[82px] rounded-[8px] text-[14px] font-bold flex items-center justify-center",
                  itemConfig.bgColor,
                  itemConfig.textColor
                )}
              >
                {itemConfig.label}
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

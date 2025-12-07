import { useState } from "react";
import { StatusSelect } from "@/components";
import type { CategoryStatusType } from "@/types/categories";

interface CategoriestatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

const userStatusConfig: Record<CategoryStatusType, CategoriestatusConfig> = {
  active: {
    label: "نشط",
    bgColor: "bg-[#27AE6029]",
    textColor: "text-[#27AE60]",
  },
  inactive: {
    label: "موقوف",
    bgColor: "bg-[#BDBDBD29]",
    textColor: "text-[#BDBDBD]",
  },
};

interface CategoriestatusSelectProps {
  status: CategoryStatusType;
}

export function CategoryStatusSelect({ status }: CategoriestatusSelectProps) {
  const [currentStatus, setCurrentStatus] = useState<CategoryStatusType>(status);

  return (
    <StatusSelect
      value={currentStatus}
      onChange={setCurrentStatus}
      labels={userStatusConfig}
    />
  );
}

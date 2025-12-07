import { useState } from "react";
import { StatusSelect } from "@/components";
import type { ProductStatusType } from "@/types/products";

interface ProductStatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

const userStatusConfig: Record<ProductStatusType, ProductStatusConfig> = {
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

interface ProductStatusSelectProps {
  status: ProductStatusType;
}

export function ProductStatusSelect({ status }: ProductStatusSelectProps) {
  const [currentStatus, setCurrentStatus] = useState<ProductStatusType>(status);

  return (
    <StatusSelect
      value={currentStatus}
      onChange={setCurrentStatus}
      labels={userStatusConfig}
    />
  );
}

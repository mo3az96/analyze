import { useState } from "react";
import { StatusSelect } from "@/components";
import type { PlaceStatusType } from "@/types/places";

interface CategoriestatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

const userStatusConfig: Record<PlaceStatusType, CategoriestatusConfig> = {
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
  status: PlaceStatusType;
}

export function PlaceStatusSelect({ status }: CategoriestatusSelectProps) {
  const [currentStatus, setCurrentStatus] = useState<PlaceStatusType>(status);

  return (
    <StatusSelect
      value={currentStatus}
      onChange={setCurrentStatus}
      labels={userStatusConfig}
    />
  );
}

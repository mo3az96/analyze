import { useState } from "react";
import { StatusSelect } from "@/components";
import type { TicketStatusType } from "@/types/tickets";

interface CategoriestatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

const userStatusConfig: Record<TicketStatusType, CategoriestatusConfig> = {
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

interface CategoriestatusSelectProps {
  status: TicketStatusType;
}

export function TicketStatusSelect({ status }: CategoriestatusSelectProps) {
  const [currentStatus, setCurrentStatus] = useState<TicketStatusType>(status);

  return (
    <div className="md:absolute md:top-[-76px] md:[inset-inline-end:0] ms-auto">
      <StatusSelect
        value={currentStatus}
        onChange={setCurrentStatus}
        labels={userStatusConfig}
      />
    </div>
  );
}

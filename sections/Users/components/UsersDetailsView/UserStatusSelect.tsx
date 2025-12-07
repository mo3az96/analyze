import { useState } from "react";
import { StatusSelect } from "@/components";
import type { UserStatusType } from "@/types/users";

interface UserstatusConfig {
  label: string;
  bgColor: string;
  textColor: string;
}

const userStatusConfig: Record<UserStatusType, UserstatusConfig> = {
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

interface UserstatusSelectProps {
  status: UserStatusType;
}

export function UserStatusSelect({ status }: UserstatusSelectProps) {
  const [currentStatus, setCurrentStatus] = useState<UserStatusType>(status);

  return (
    <StatusSelect
      value={currentStatus}
      onChange={setCurrentStatus}
      labels={userStatusConfig}
    />
  );
}

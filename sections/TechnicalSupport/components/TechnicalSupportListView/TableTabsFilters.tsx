import { Tabs } from "@/components";

const tabs = [
  {
    id: "all-tickets",
    label: "كل التذاكر",
  },
  {
    id: "pending-tickets",
    label: "قيد الأنتظار",
  },
  {
    id: "in-progress-tickets",
    label: "قيد التنفيذ",
  },
  {
    id: "solved-tickets",
    label: "تم الحل",
  },
  {
    id: "closed-tickets",
    label: "مغلقة",
  },
  {
    id: "rejected-tickets",
    label: "مرفوضة",
  },
];

export function TableTabsFilters() {
  return <Tabs tabs={tabs} />;
}



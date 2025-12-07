import { Tabs } from "@/components";

const tabs = [
  {
    id: "all-Users",
    label: "كل المستخدمين",
  },
  {
    id: "active-Users",
    label: "نشط",
  },
  {
    id: "suspended-Users",
    label: "موقوف",
  },
];

export function TableTabsFilters() {
  return <Tabs tabs={tabs} />;
}

import { Tabs } from "@/components";

const tabs = [
  {
    id: "all-Categories",
    label: "كل التصنيفات",
  },
  {
    id: "active-Categories",
    label: "نشط",
  },
  {
    id: "suspended-Categories",
    label: "موقوف",
  },
];

export function TableTabsFilters() {
  return <Tabs tabs={tabs} />;
}

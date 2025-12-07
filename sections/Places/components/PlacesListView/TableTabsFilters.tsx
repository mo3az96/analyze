import { Tabs } from "@/components";

const tabs = [
  {
    id: "all-Places",
    label: "كل الأماكن",
  },
  {
    id: "active-Places",
    label: "نشط",
  },
  {
    id: "suspended-Places",
    label: "موقوف",
  },
];

export function TableTabsFilters() {
  return <Tabs tabs={tabs} />;
}

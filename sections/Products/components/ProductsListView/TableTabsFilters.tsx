import { Tabs } from "@/components";

const tabs = [
  {
    id: "all-products",
    label: "كل المنتجات",
  },
  {
    id: "active-products",
    label: "نشط",
  },
  {
    id: "suspended-products",
    label: "موقوف",
  },
];

export function TableTabsFilters() {
  return <Tabs tabs={tabs} />;
}
